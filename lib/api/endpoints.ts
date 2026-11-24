"use client";

import {
  jsonBody,
  queryString,
  request,
  requestBlob,
  type StoredSession,
} from "@/lib/api/client";
import type {
  Account,
  Attendance,
  AttendanceStatus,
  Attendee,
  AuthResult,
  BlockRecord,
  Community,
  CommunityInput,
  CommunityReport,
  Connection,
  Contact,
  ContactFilters,
  ContactInput,
  Event,
  EventInput,
  Membership,
  Note,
  NoteInput,
  Paginated,
  Profile,
  ProfileInput,
  UserReport,
  VoiceResult,
} from "@/types/api";

function get<T>(path: string, anonymous = false) {
  return request<T>(path, { method: "GET", anonymous });
}

function post<T>(path: string, body: unknown, anonymous = false) {
  return request<T>(path, { method: "POST", body: jsonBody(body), anonymous });
}

function postEmpty<T>(path: string) {
  return request<T>(path, { method: "POST" });
}

function patch<T>(path: string, body: unknown) {
  return request<T>(path, { method: "PATCH", body: jsonBody(body) });
}

function del<T>(path: string, body?: unknown) {
  return request<T>(
    path,
    body === undefined ? { method: "DELETE" } : { method: "DELETE", body: jsonBody(body) },
  );
}

function hasContactUpload(input: ContactInput) {
  return (
    (typeof File !== "undefined" && input.photo instanceof File) ||
    input.remove_photo === true
  );
}

function contactFormBody(input: ContactInput) {
  const body = new FormData();
  Object.entries(input).forEach(([key, value]) => {
    if (value === undefined) return;
    if (value === null) {
      body.append(key, "");
      return;
    }
    if (key === "photo") {
      if (typeof File !== "undefined" && value instanceof File) {
        body.append("photo", value);
      }
      return;
    }
    if (key === "tags") {
      const tags = value as string[];
      if (tags.length) {
        tags.forEach((tag) => body.append("tags", tag));
      } else {
        body.append("tags", "");
      }
      return;
    }
    body.append(key, String(value));
  });
  return body;
}

export const healthApi = {
  ready: () => get<{ status: string }>("/api/ready/", true),
};

export const authApi = {
  google: (credential: string) =>
    post<AuthResult>("/api/auth/google/", { credential }, true),
  logout: (refresh: string) =>
    request<void>("/api/auth/logout/", {
      method: "POST",
      body: jsonBody({ refresh }),
      skipRefresh: true,
    }),
  me: () => get<Account>("/api/auth/me/"),
  reactivate: (credential: string) =>
    post<AuthResult>(
      "/api/auth/reactivate/",
      { credential, confirmation: "REACTIVATE" },
      true,
    ),
  deactivate: (credential: string) =>
    post<void>("/api/auth/deactivate/", {
      credential,
      confirmation: "DEACTIVATE",
    }),
  deleteAccount: (credential: string) =>
    del<void>("/api/auth/me/delete/", {
      credential,
      confirmation: "DELETE MY ACCOUNT",
    }),
};

export const profileApi = {
  me: () => get<Profile>("/api/profiles/me/"),
  save: (input: ProfileInput, create: boolean) =>
    create
      ? post<Profile>("/api/profiles/me/", input)
      : request<Profile>("/api/profiles/me/", {
          method: "PATCH",
          body: jsonBody(input),
        }),
  uploadPhoto: (photo: File) => {
    const body = new FormData();
    body.append("photo", photo);
    return request<{ photo_url: string | null }>("/api/profiles/me/photo/", {
      method: "POST",
      body,
    });
  },
  deletePhoto: () => del<void>("/api/profiles/me/photo/"),
  member: (userId: string) => get<Profile>(`/api/profiles/${userId}/`),
};

export type EventFilters = {
  q?: string;
  category?: string;
  country?: string;
  city?: string;
  start_after?: string;
  start_before?: string;
  page?: number;
  page_size?: number;
};

export const eventsApi = {
  list: (filters: EventFilters = {}) =>
    get<Paginated<Event>>(`/api/events/${queryString(filters)}`),
  get: (eventId: string) => get<Event>(`/api/events/${eventId}/`),
  create: (input: EventInput) => post<Event>("/api/events/", input),
  attendance: (eventId: string) =>
    get<Attendance>(`/api/events/${eventId}/attendance/me/`),
  setAttendance: (eventId: string, status: AttendanceStatus = "attending") =>
    request<Attendance>(`/api/events/${eventId}/attendance/me/`, {
      method: "PUT",
      body: jsonBody({ attendance_status: status }),
    }),
  deleteAttendance: (eventId: string) =>
    del<void>(`/api/events/${eventId}/attendance/me/`),
  attendees: (
    eventId: string,
    filters: {
      q?: string;
      name?: string;
      organization?: string;
      location?: string;
      skill?: string[];
      interest?: string[];
      role?: string[];
      ordering?: "name" | "organization" | "location" | "joined_at" | "-name" | "-organization" | "-location" | "-joined_at";
      page?: number;
      page_size?: number;
    } = {},
  ) => get<Paginated<Attendee>>(`/api/events/${eventId}/attendees/${queryString(filters)}`),
  exportAttendees: (eventId: string) =>
    requestBlob(`/api/events/${eventId}/attendees/export/`),
};

export const connectionsApi = {
  list: (page = 1, pageSize = 20) =>
    get<Paginated<Connection>>(`/api/connections/${queryString({ page, page_size: pageSize })}`),
  send: (targetUserId: string) =>
    post<Connection>("/api/connections/", { target_user_id: targetUserId }),
  accept: (connectionId: string) =>
    postEmpty<Connection>(`/api/connections/${connectionId}/accept/`),
  reject: (connectionId: string) =>
    postEmpty<Connection>(`/api/connections/${connectionId}/reject/`),
  delete: (connectionId: string) => del<void>(`/api/connections/${connectionId}/`),
  blocks: () => get<Paginated<BlockRecord>>("/api/connections/blocks/"),
  block: (targetUserId: string) =>
    post<BlockRecord>("/api/connections/blocks/", {
      target_user_id: targetUserId,
    }),
  unblock: (targetUserId: string) =>
    del<void>(`/api/connections/blocks/${targetUserId}/`),
  reports: () => get<Paginated<UserReport>>("/api/connections/reports/"),
  report: (
    targetUserId: string,
    reason: "spam" | "harassment" | "impersonation" | "inappropriate" | "other",
    details?: string,
  ) => post<UserReport>("/api/connections/reports/", {
    target_user_id: targetUserId,
    reason,
    ...(details ? { details } : {}),
  }),
};

export const notesApi = {
  list: (q?: string, pageSize = 20) =>
    get<Paginated<Note>>(`/api/notes/${queryString({ q, page_size: pageSize })}`),
  create: (input: NoteInput) => post<Note>("/api/notes/", input),
  update: (noteId: string, body: string, eventId?: string | null) =>
    patch<Note>(`/api/notes/${noteId}/`, {
      body,
      ...(eventId === undefined ? {} : { event_id: eventId }),
    }),
  delete: (noteId: string) => del<void>(`/api/notes/${noteId}/`),
};

export const contactsApi = {
  list: (filters: ContactFilters = {}) =>
    get<Paginated<Contact>>(
      `/api/contacts/${queryString({
        q: filters.q,
        event_id: filters.event_id,
        organization: filters.organization,
        location: filters.location,
        tag: filters.tag,
        is_favorite:
          filters.is_favorite === undefined ? undefined : String(filters.is_favorite),
        ordering: filters.ordering,
        page: filters.page,
        page_size: filters.page_size,
      })}`,
    ),
  get: (contactId: string) => get<Contact>(`/api/contacts/${contactId}/`),
  create: (input: ContactInput) =>
    hasContactUpload(input)
      ? request<Contact>("/api/contacts/", {
          method: "POST",
          body: contactFormBody(input),
        })
      : post<Contact>("/api/contacts/", input),
  update: (contactId: string, input: ContactInput) =>
    hasContactUpload(input)
      ? request<Contact>(`/api/contacts/${contactId}/`, {
          method: "PATCH",
          body: contactFormBody(input),
        })
      : patch<Contact>(`/api/contacts/${contactId}/`, input),
  delete: (contactId: string) => del<void>(`/api/contacts/${contactId}/`),
};

export type MemberAction =
  | "approve"
  | "reject"
  | "remove"
  | "promote"
  | "demote"
  | "transfer-ownership";

export const communitiesApi = {
  list: (q?: string, pageSize = 20) =>
    get<Paginated<Community>>(`/api/communities/${queryString({ q, page_size: pageSize })}`),
  create: (input: CommunityInput) => post<Community>("/api/communities/", input),
  get: (communityId: string) => get<Community>(`/api/communities/${communityId}/`),
  update: (communityId: string, input: CommunityInput) =>
    patch<Community>(`/api/communities/${communityId}/`, input),
  join: (communityId: string) =>
    postEmpty<Membership>(`/api/communities/${communityId}/members/`),
  leave: (communityId: string) =>
    del<void>(`/api/communities/${communityId}/membership/me/`),
  myMembership: (communityId: string) =>
    get<Membership>(`/api/communities/${communityId}/membership/me/`),
  members: (communityId: string) =>
    get<Paginated<Membership>>(`/api/communities/${communityId}/members/`),
  memberAction: (communityId: string, membershipId: string, action: MemberAction) =>
    postEmpty<Membership>(
      `/api/communities/${communityId}/members/${membershipId}/${action}/`,
    ),
  reports: () =>
    get<Paginated<CommunityReport>>("/api/communities/reports/"),
  report: (
    communityId: string,
    reason: "spam" | "harassment" | "inappropriate" | "other",
    details?: string,
  ) => post<CommunityReport>("/api/communities/reports/", {
    community_id: communityId,
    reason,
    ...(details ? { details } : {}),
  }),
};

export const voiceApi = {
  onboarding: (audio: File) => {
    const body = new FormData();
    body.append("audio", audio);
    return request<VoiceResult>("/api/voice/onboarding/", {
      method: "POST",
      body,
    });
  },
};

export function sessionFromAuth(result: AuthResult): StoredSession {
  return {
    access: result.access,
    refresh: result.refresh,
    user: result.user,
  };
}
