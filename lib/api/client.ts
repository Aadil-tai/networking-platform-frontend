"use client";

import type { Account, AuthTokens } from "@/types/api";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://networking-api.aadiltai.com"
).replace(/\/+$/, "");

export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "1016260077064-fp5k401o52nil0rk1ta6c26opv1r1n81.apps.googleusercontent.com";

const SESSION_KEY = "networking-platform.session.v1";
export const SESSION_CHANGE_EVENT = "networking-platform:session-change";
export const SESSION_EXPIRED_EVENT = "networking-platform:session-expired";

export type StoredSession = AuthTokens & { user: Account };

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export class SessionExpiredError extends Error {
  constructor() {
    super("Your session has expired. Sign in again.");
    this.name = "SessionExpiredError";
  }
}

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  anonymous?: boolean;
  skipRefresh?: boolean;
};

function canUseStorage() {
  return typeof window !== "undefined";
}

export function readSession(): StoredSession | null {
  if (!canUseStorage()) return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as StoredSession;
    if (
      typeof value.access !== "string" ||
      typeof value.refresh !== "string" ||
      typeof value.user?.id !== "string"
    ) {
      window.localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return value;
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function writeSession(session: StoredSession) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

export function clearSession() {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

function dispatchSessionExpired() {
  if (!canUseStorage()) return;
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

function formatValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(formatValue).join(", ");
  if (value && typeof value === "object") {
    const detail = (value as { detail?: unknown }).detail;
    if (typeof detail === "string") return detail;
    return Object.entries(value)
      .map(([key, item]) => `${key}: ${formatValue(item)}`)
      .join(" · ");
  }
  return String(value);
}

export function messageFromDetails(details: unknown): string {
  if (details === null || details === undefined) return "Request failed.";
  return formatValue(details);
}

async function readError(response: Response) {
  let details: unknown = null;
  try {
    const payload = (await response.json()) as {
      error?: { status?: number; details?: unknown };
      detail?: unknown;
    };
    details = payload.error?.details ?? payload.detail ?? payload;
  } catch {
    details = `Server returned ${response.status}.`;
  }
  return new ApiError(messageFromDetails(details), response.status, details);
}

async function refreshAccessToken() {
  const session = readSession();
  if (!session?.refresh) throw new SessionExpiredError();

  const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: session.refresh }),
  });

  if (!response.ok) {
    clearSession();
    throw new SessionExpiredError();
  }

  const payload = (await response.json()) as { access?: string };
  if (typeof payload.access !== "string") {
    clearSession();
    throw new SessionExpiredError();
  }

  writeSession({ ...session, access: payload.access });
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
  allowRefresh = true,
): Promise<T> {
  const { anonymous = false, skipRefresh = false, headers: headerInit, ...rest } =
    options;
  const headers = new Headers(headerInit);
  const session = readSession();

  if (!anonymous && session?.access) {
    headers.set("Authorization", `Bearer ${session.access}`);
  }

  if (
    rest.body &&
    typeof rest.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
  });

  if (
    response.status === 401 &&
    !anonymous &&
    !skipRefresh &&
    allowRefresh &&
    session?.refresh
  ) {
    try {
      await refreshAccessToken();
      return await request<T>(path, options, false);
    } catch (error) {
      if (error instanceof SessionExpiredError) {
        dispatchSessionExpired();
        throw error;
      }
      throw error;
    }
  }

  if (response.status === 401 && !anonymous && session?.refresh && !allowRefresh) {
    clearSession();
    dispatchSessionExpired();
    throw new SessionExpiredError();
  }

  if (!response.ok) {
    throw await readError(response);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export function jsonBody(value: unknown): string {
  return JSON.stringify(value);
}

export function queryString(
  params: Record<string, string | number | null | undefined | string[]>,
): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined || value === "") return;
    if (Array.isArray(value)) {
      value.forEach((item) => search.append(key, item));
      return;
    }
    search.set(key, String(value));
  });
  const result = search.toString();
  return result ? `?${result}` : "";
}
