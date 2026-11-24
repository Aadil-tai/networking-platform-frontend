"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { SignInPanel } from "@/components/auth/google-sign-in";
import { EmptyState, ErrorState, LoadingState, PageHeading, Panel, Pill } from "@/components/ui/ui";
import { eventsApi } from "@/lib/api/endpoints";
import { errorMessage, formatDateTime, humanize } from "@/lib/format";
import { useSession } from "@/lib/auth/session";
import type { Event as EventRecord } from "@/types/api";

export default function DiscoverPage() {
  const { session, ready } = useSession();
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await eventsApi.list({ page_size: 100 });
      setEvents(result.results);
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void load());
  }, [session, load]);

  if (!ready) return <LoadingState label="Preparing events" />;

  if (!session) {
    return (
      <div>
        <PageHeading
          title="Explore Events"
          description="Find events where you can meet people and save them privately."
        />
        <SignInPanel title="Sign in to explore events" />
      </div>
    );
  }

  return (
    <div>
      <PageHeading
        title="Explore Events"
        description="Browse events, then save the people you meet in your private contacts."
      />
      {error ? (
        <div className="mb-4">
          <ErrorState message={error} onRetry={() => void load()} />
        </div>
      ) : null}

      {loading ? (
        <LoadingState label="Loading events" />
      ) : events.length ? (
        <div>
          {events.map((event) => (
            <Panel key={event.id}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{event.name}</p>
                  <p className="mt-1 text-xs text-muted">{formatDateTime(event.start_at)}</p>
                </div>
                <Pill tone={event.verification_status === "verified" ? "success" : "warning"}>
                  {humanize(event.verification_status)}
                </Pill>
              </div>
              {event.description ? (
                <p className="mt-3 line-clamp-3 text-sm leading-5 text-muted">{event.description}</p>
              ) : null}
              <p className="mt-3 text-xs text-subtle">
                {[event.venue, event.city, event.country].filter(Boolean).join(" · ") || "Location to be announced"}
              </p>
              <Link
                href="/network"
                className="mt-4 inline-flex min-h-9 items-center text-xs font-semibold text-primary underline"
              >
                Add someone you met
              </Link>
            </Panel>
          ))}
        </div>
      ) : (
        <div>
          <EmptyState>
            No events are available yet. Your saved contacts will still be ready in My Contacts.
          </EmptyState>
          <Link
            href="/network"
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-line bg-surface px-4 text-sm font-semibold text-ink"
          >
            Open My Contacts
          </Link>
        </div>
      )}
      <p className="mt-4 text-center text-xs leading-5 text-subtle">
        People you meet do not need platform accounts. Contacts stay private to you.
      </p>
    </div>
  );
}
