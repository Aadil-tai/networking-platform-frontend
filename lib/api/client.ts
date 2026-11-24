"use client";

import type { Account, AuthTokens } from "@/types/api";

const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const configuredGoogleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

if (!configuredApiBaseUrl) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is required.");
}
if (!configuredGoogleClientId) {
  throw new Error("NEXT_PUBLIC_GOOGLE_CLIENT_ID is required.");
}

export const API_BASE_URL = configuredApiBaseUrl.replace(/\/+$/, "");
export const GOOGLE_CLIENT_ID = configuredGoogleClientId;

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

let refreshInFlight: Promise<StoredSession> | null = null;
let refreshTokenInFlight: string | null = null;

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

function expireSession() {
  clearSession();
  dispatchSessionExpired();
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

async function performRefresh(session: StoredSession) {
  const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: session.refresh }),
  });

  if (!response.ok) {
    throw new Error("Refresh request failed.");
  }

  const payload = (await response.json()) as {
    access?: unknown;
    refresh?: unknown;
  };
  if (
    typeof payload.access !== "string" ||
    typeof payload.refresh !== "string"
  ) {
    throw new Error("Refresh response was invalid.");
  }

  const next = {
    ...session,
    access: payload.access,
    refresh: payload.refresh,
  };
  writeSession(next);
  return next;
}

export async function refreshAccessToken(): Promise<StoredSession> {
  const session = readSession();
  if (!session?.refresh) throw new SessionExpiredError();

  if (refreshInFlight && refreshTokenInFlight === session.refresh) {
    return refreshInFlight;
  }

  const token = session.refresh;
  const inFlight = performRefresh(session)
    .catch(() => {
      throw new SessionExpiredError();
    })
    .finally(() => {
      if (refreshInFlight === inFlight) {
        refreshInFlight = null;
        refreshTokenInFlight = null;
      }
    });

  refreshInFlight = inFlight;
  refreshTokenInFlight = token;
  return inFlight;
}

async function fetchWithAuth(
  path: string,
  options: RequestOptions,
  allowRefresh: boolean,
) {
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

  if (response.status !== 401 || anonymous || skipRefresh) {
    return response;
  }

  const current = readSession();
  if (current?.access && current.access !== session?.access) {
    return fetchWithAuth(path, options, false);
  }

  if (allowRefresh) {
    try {
      await refreshAccessToken();
    } catch (error) {
      expireSession();
      throw error;
    }
    return fetchWithAuth(path, options, false);
  }

  expireSession();
  throw new SessionExpiredError();
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
  allowRefresh = true,
): Promise<T> {
  const response = await fetchWithAuth(path, options, allowRefresh);

  if (!response.ok) {
    throw await readError(response);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export async function requestBlob(
  path: string,
  options: RequestOptions = {},
  allowRefresh = true,
): Promise<Blob> {
  const response = await fetchWithAuth(path, options, allowRefresh);

  if (!response.ok) {
    throw await readError(response);
  }

  return response.blob();
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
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
