import assert from "node:assert/strict";
import test from "node:test";

function installWindow() {
  const values = new Map<string, string>();
  const events: string[] = [];
  const fakeWindow = {
    localStorage: {
      getItem(key: string) {
        return values.get(key) ?? null;
      },
      setItem(key: string, value: string) {
        values.set(key, value);
      },
      removeItem(key: string) {
        values.delete(key);
      },
    },
    dispatchEvent(event: { type: string }) {
      events.push(event.type);
      return true;
    },
  };
  (globalThis as unknown as { window: unknown }).window = fakeWindow;
  return { values, events };
}

test("concurrent 401 responses share one refresh and persist the rotated tokens", async () => {
  process.env.NEXT_PUBLIC_API_BASE_URL = "https://api.example.com";
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID = "client.apps.googleusercontent.com";
  installWindow();

  const client = await import("../lib/api/client.ts");
  client.writeSession({
    access: "old-access",
    refresh: "old-refresh",
    user: {
      id: "user-1",
      email: "user@example.com",
      full_name: "User",
      created_at: "",
      updated_at: "",
    },
  } as never);

  const originalFetch = globalThis.fetch;
  let refreshCalls = 0;
  let protectedCalls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("/api/auth/token/refresh/")) {
      refreshCalls += 1;
      return new Response(
        JSON.stringify({ access: "new-access", refresh: "new-refresh" }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    protectedCalls += 1;
    if (protectedCalls <= 2) {
      return new Response("{}", { status: 401 });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    const results = await Promise.all([
      client.request<{ ok: boolean }>("/api/one/"),
      client.request<{ ok: boolean }>("/api/two/"),
    ]);
    assert.deepEqual(results, [{ ok: true }, { ok: true }]);
    assert.equal(refreshCalls, 1);
    assert.equal(protectedCalls, 4);
    assert.equal(client.readSession()?.access, "new-access");
    assert.equal(client.readSession()?.refresh, "new-refresh");
  } finally {
    globalThis.fetch = originalFetch;
    delete (globalThis as unknown as { window?: unknown }).window;
  }
});

test("failed refresh clears the session and dispatches session expiry", async () => {
  process.env.NEXT_PUBLIC_API_BASE_URL = "https://api.example.com";
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID = "client.apps.googleusercontent.com";
  const { events } = installWindow();

  const client = await import("../lib/api/client.ts");
  client.writeSession({
    access: "old-access",
    refresh: "old-refresh",
    user: {
      id: "user-1",
      email: "user@example.com",
      full_name: "User",
      created_at: "",
      updated_at: "",
    },
  } as never);

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("/api/auth/token/refresh/")) {
      return new Response("{}", { status: 400 });
    }
    return new Response("{}", { status: 401 });
  }) as typeof fetch;

  try {
    await assert.rejects(
      client.request("/api/protected/"),
      (error: unknown) => error instanceof client.SessionExpiredError,
    );
    assert.equal(client.readSession(), null);
    assert.ok(events.includes(client.SESSION_EXPIRED_EVENT));
  } finally {
    globalThis.fetch = originalFetch;
    delete (globalThis as unknown as { window?: unknown }).window;
  }
});

test("stale 401 after a completed refresh retries without another refresh", async () => {
  process.env.NEXT_PUBLIC_API_BASE_URL = "https://api.example.com";
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID = "client.apps.googleusercontent.com";
  installWindow();

  const client = await import("../lib/api/client.ts");
  client.writeSession({
    access: "old-access",
    refresh: "old-refresh",
    user: {
      id: "user-1",
      email: "user@example.com",
      full_name: "User",
      created_at: "",
      updated_at: "",
    },
  } as never);

  const originalFetch = globalThis.fetch;
  let refreshCalls = 0;
  let protectedCalls = 0;
  const stale = { release: () => {} };
  const staleResponse = new Promise<void>((resolve) => {
    stale.release = resolve;
  });

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("/api/auth/token/refresh/")) {
      refreshCalls += 1;
      return new Response(
        JSON.stringify({ access: "new-access", refresh: "new-refresh" }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    protectedCalls += 1;
    if (protectedCalls === 1) {
      return new Response("{}", { status: 401 });
    }
    if (protectedCalls === 2) {
      await staleResponse;
      return new Response("{}", { status: 401 });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    const first = client.request<{ ok: boolean }>("/api/one/");
    const second = client.request<{ ok: boolean }>("/api/two/");
    await first;
    stale.release();
    await second;

    assert.equal(refreshCalls, 1);
    assert.equal(protectedCalls, 4);
    assert.equal(client.readSession()?.access, "new-access");
    assert.equal(client.readSession()?.refresh, "new-refresh");
  } finally {
    globalThis.fetch = originalFetch;
    delete (globalThis as unknown as { window?: unknown }).window;
  }
});
