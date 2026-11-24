"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth/session";
import { SignInPanel } from "@/components/auth/google-sign-in";
import { Button, EmptyState, ErrorState, FormField, LoadingState, PageHeading, Panel, Pill, inputClass } from "@/components/ui/ui";
import { eventsApi, type EventFilters } from "@/lib/api/endpoints";
import { ApiError, downloadBlob } from "@/lib/api/client";
import { errorMessage, formatDateTime, humanize } from "@/lib/format";
import type { Attendance, AttendanceStatus, Event } from "@/types/api";

const emptyEvent = {
  name: "",
  description: "",
  category: "",
  venue: "",
  city: "",
  country: "",
  start_at: "",
  end_at: "",
  organizer_name: "",
  event_url: "",
};

function toIso(value: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
}

function exportFileName(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug || "event"}-attendees.xlsx`;
}

export default function EventsPage() {
  const { session, ready } = useSession();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const [attendance, setAttendance] = useState<Record<string, Attendance | null>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyEvent);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [exportingId, setExportingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const filters: EventFilters = {
      q: q.trim() || undefined,
      category: category.trim() || undefined,
      city: city.trim() || undefined,
      page_size: 100,
    };
    try {
      const result = await eventsApi.list(filters);
      setEvents(result.results);
      const records = await Promise.all(
        result.results.map(async (event) => {
          try {
            return [event.id, await eventsApi.attendance(event.id)] as const;
          } catch (cause) {
            if (cause instanceof ApiError && cause.status === 404) return [event.id, null] as const;
            return [event.id, null] as const;
          }
        }),
      );
      setAttendance(Object.fromEntries(records));
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setLoading(false);
    }
  }, [q, category, city]);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void load());
  }, [session, load]);

  function updateForm(key: keyof typeof emptyEvent, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function createEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      await eventsApi.create({
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        category: form.category.trim() || undefined,
        venue: form.venue.trim() || undefined,
        city: form.city.trim() || undefined,
        country: form.country.trim() || undefined,
        start_at: toIso(form.start_at),
        end_at: toIso(form.end_at),
        organizer_name: form.organizer_name.trim() || undefined,
        event_url: form.event_url.trim() || undefined,
      });
      setForm(emptyEvent);
      setShowForm(false);
      await load();
    } catch (cause) {
      setFormError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function setStatus(eventId: string, status: AttendanceStatus | null) {
    setError(null);
    try {
      if (status === null) {
        await eventsApi.deleteAttendance(eventId);
        setAttendance((current) => ({ ...current, [eventId]: null }));
      } else {
        const record = await eventsApi.setAttendance(eventId, status);
        setAttendance((current) => ({ ...current, [eventId]: record }));
      }
    } catch (cause) {
      setError(errorMessage(cause));
    }
  }

  async function exportAttendees(event: Event) {
    setError(null);
    setExportingId(event.id);
    try {
      const workbook = await eventsApi.exportAttendees(event.id);
      downloadBlob(workbook, exportFileName(event.name));
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setExportingId(null);
    }
  }

  if (!ready) return <LoadingState label="Preparing events" />;
  if (!session) {
    return (
      <div>
        <PageHeading title="Events" description="Find events and see who is attending." />
        <SignInPanel title="Sign in to explore events" />
      </div>
    );
  }

  return (
    <div>
      <PageHeading
        title="Events"
        description="Discover verified events and keep track of the ones you plan to attend."
        action={
          <Button size="sm" variant={showForm ? "secondary" : "primary"} onClick={() => setShowForm((value) => !value)}>
            {showForm ? "Close" : "Add"}
          </Button>
        }
      />

      {showForm ? (
        <Panel title="Add an event" description="New events are submitted for verification.">
          <form onSubmit={createEvent} className="space-y-3">
            <FormField label="Event name"><input className={inputClass} required value={form.name} onChange={(event) => updateForm("name", event.target.value)} /></FormField>
            <FormField label="Description"><textarea className={`${inputClass} min-h-20`} value={form.description} onChange={(event) => updateForm("description", event.target.value)} /></FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Category"><input className={inputClass} value={form.category} onChange={(event) => updateForm("category", event.target.value)} /></FormField>
              <FormField label="Organizer"><input className={inputClass} value={form.organizer_name} onChange={(event) => updateForm("organizer_name", event.target.value)} /></FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Starts"><input className={inputClass} type="datetime-local" required value={form.start_at} onChange={(event) => updateForm("start_at", event.target.value)} /></FormField>
              <FormField label="Ends"><input className={inputClass} type="datetime-local" required value={form.end_at} onChange={(event) => updateForm("end_at", event.target.value)} /></FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Venue"><input className={inputClass} value={form.venue} onChange={(event) => updateForm("venue", event.target.value)} /></FormField>
              <FormField label="City"><input className={inputClass} value={form.city} onChange={(event) => updateForm("city", event.target.value)} /></FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Country"><input className={inputClass} value={form.country} onChange={(event) => updateForm("country", event.target.value)} /></FormField>
              <FormField label="Event URL"><input className={inputClass} type="url" value={form.event_url} onChange={(event) => updateForm("event_url", event.target.value)} /></FormField>
            </div>
            {formError ? <ErrorState message={formError} /> : null}
            <Button type="submit" className="w-full" disabled={saving}>{saving ? "Submitting..." : "Submit event"}</Button>
          </form>
        </Panel>
      ) : null}

      <Panel title="Filter events">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void load();
          }}
          className="space-y-3"
        >
          <input className={inputClass} placeholder="Search events" value={q} onChange={(event) => setQ(event.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <input className={inputClass} placeholder="Category" value={category} onChange={(event) => setCategory(event.target.value)} />
            <input className={inputClass} placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Searching..." : "Search"}</Button>
        </form>
      </Panel>

      {error ? <div className="mb-4"><ErrorState message={error} onRetry={() => void load()} /></div> : null}
      {loading ? <LoadingState label="Loading events" /> : null}

      {!loading && events.length ? (
        <div className="space-y-3">
          {events.map((event) => {
            const record = attendance[event.id];
            return (
              <Panel key={event.id}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold">{event.name}</h2>
                    <p className="mt-1 text-xs text-muted">{formatDateTime(event.start_at)}</p>
                    <p className="mt-1 text-xs text-subtle">
                      {[event.venue, event.city, event.country].filter(Boolean).join(" · ") || "Location to be announced"}
                    </p>
                  </div>
                  <Pill tone={event.verification_status === "verified" ? "success" : "warning"}>
                    {humanize(event.verification_status)}
                  </Pill>
                </div>
                {event.description ? <p className="mt-3 text-sm leading-5 text-muted">{event.description}</p> : null}
                {event.category ? <div className="mt-3"><Pill>{event.category}</Pill></div> : null}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {record ? (
                    <>
                      <Pill tone="primary">{humanize(record.attendance_status)}</Pill>
                      <Button size="sm" variant="secondary" onClick={() => void setStatus(event.id, "interested")}>
                        Interested
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => void setStatus(event.id, "attending")}>
                        Attending
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => void setStatus(event.id, null)}>Remove</Button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" onClick={() => void setStatus(event.id, "attending")}>I am attending</Button>
                      <Button size="sm" variant="secondary" onClick={() => void setStatus(event.id, "interested")}>Interested</Button>
                    </>
                  )}
                  <Link href="/discover" className="min-h-9 px-2 text-xs font-semibold text-primary underline">
                    Find people
                  </Link>
                  {event.created_by === session.user.id ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={exportingId === event.id}
                      onClick={() => void exportAttendees(event)}
                    >
                      {exportingId === event.id ? "Exporting..." : "Export attendees"}
                    </Button>
                  ) : null}
                </div>
              </Panel>
            );
          })}
        </div>
      ) : !loading ? (
        <EmptyState>No events match these filters.</EmptyState>
      ) : null}
    </div>
  );
}
