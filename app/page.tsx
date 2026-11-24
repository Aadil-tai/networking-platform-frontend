"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { SignInPanel } from "@/components/auth/google-sign-in";
import { Button, EmptyState, ErrorState, LoadingState, PageHeading, Panel, Pill } from "@/components/ui/ui";
import { contactsApi, eventsApi, profileApi } from "@/lib/api/endpoints";
import { errorMessage, formatDateTime, humanize } from "@/lib/format";
import { useSession } from "@/lib/auth/session";
import type { Contact, Event as EventRecord, Profile } from "@/types/api";

const quickLinks = [
  { href: "/events", label: "Events", detail: "Browse what is happening" },
  { href: "/discover", label: "Explore", detail: "Find events worth attending" },
  { href: "/network", label: "My Contacts", detail: "Save people you meet" },
  { href: "/profile", label: "Profile", detail: "Tell your story" },
];

export default function HomePage() {
  const { session, ready } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileMissing, setProfileMissing] = useState(false);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const [profileResult, eventsResult, contactsResult] = await Promise.allSettled([
      profileApi.me(),
      eventsApi.list({ page_size: 3 }),
      contactsApi.list({ page_size: 3, ordering: "-updated_at" }),
    ]);

    if (profileResult.status === "fulfilled") {
      setProfile(profileResult.value);
      setProfileMissing(false);
    } else {
      setProfile(null);
      setProfileMissing(profileResult.reason?.status === 404);
    }

    if (eventsResult.status === "fulfilled") setEvents(eventsResult.value.results);
    if (contactsResult.status === "fulfilled") setContacts(contactsResult.value.results);

    const failure = [eventsResult, contactsResult].find((result) => result.status === "rejected");
    if (failure?.status === "rejected") setError(errorMessage(failure.reason));
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void load());
  }, [session, load]);

  if (!ready) return <LoadingState label="Preparing your space" />;

  if (!session) {
    return (
      <div>
        <div className="mb-6 rounded-2xl bg-primary p-5 text-white">
          <Pill tone="primary">Professional networking, made human</Pill>
          <h1 className="mt-3 text-2xl font-semibold leading-tight">
            Meet the right people at the right events.
          </h1>
          <p className="mt-2 text-sm leading-6 text-white/80">
            Explore events, save the people you meet, and remember every conversation in one
            private mobile-first space.
          </p>
        </div>
        <SignInPanel />
        <Panel title="What you can do">
          <ul className="space-y-3 text-sm leading-5 text-muted">
            <li>Browse events and pick the ones worth attending.</li>
            <li>Add people you meet without needing their account.</li>
            <li>Keep conversation and follow-up notes private to you.</li>
          </ul>
        </Panel>
      </div>
    );
  }

  return (
    <div>
      <PageHeading
        title={`Welcome back${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`}
        description="Here is what is happening across your events and contacts."
      />

      {error ? (
        <div className="mb-4">
          <ErrorState message={error} onRetry={() => void load()} />
        </div>
      ) : null}
      {loading ? <div className="mb-4"><LoadingState /></div> : null}

      <div className="mb-4 grid grid-cols-2 gap-3">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-lg border border-line bg-surface p-4 shadow-sm transition-colors hover:border-primary/40"
          >
            <span className="block text-sm font-semibold">{link.label}</span>
            <span className="mt-1 block text-xs leading-4 text-muted">{link.detail}</span>
          </Link>
        ))}
      </div>

      <Panel
        title="Your profile"
        action={
          <Link href="/profile" className="text-xs font-semibold text-primary underline">
            {profile ? "Edit" : "Create"}
          </Link>
        }
      >
        {profile ? (
          <div className="space-y-2">
            <p className="text-sm text-muted">{profile.headline || "Add a headline to stand out."}</p>
            <div className="flex flex-wrap gap-1.5">
              <Pill tone={profile.visibility === "members" ? "success" : "neutral"}>
                {humanize(profile.visibility)} visibility
              </Pill>
              {profile.interests.slice(0, 3).map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>
        ) : profileMissing ? (
          <EmptyState>Your profile has not been created yet. Add it when you are ready.</EmptyState>
        ) : (
          <EmptyState>Profile information is unavailable.</EmptyState>
        )}
      </Panel>

      <Panel
        title="Upcoming events"
        action={<Link href="/events" className="text-xs font-semibold text-primary underline">See all</Link>}
      >
        {events.length ? (
          <ul className="space-y-3">
            {events.map((event) => (
              <li key={event.id} className="rounded-md border border-line p-3">
                <p className="text-sm font-semibold">{event.name}</p>
                <p className="mt-1 text-xs text-muted">{formatDateTime(event.start_at)}</p>
                {event.city ? <p className="mt-1 text-xs text-subtle">{event.city}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState>No events yet. Add one from the Events tab.</EmptyState>
        )}
      </Panel>

      <Panel
        title="My contacts"
        action={<Link href="/network" className="text-xs font-semibold text-primary underline">Open</Link>}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-pill bg-primary/10 text-sm font-semibold text-primary">
            {contacts.length}
          </span>
          <div>
            <p className="text-sm font-medium">Private contacts</p>
            <p className="text-xs text-muted">People you have met and want to follow up with.</p>
          </div>
        </div>
      </Panel>

      <Panel
        title="Recently saved"
        action={<Link href="/network" className="text-xs font-semibold text-primary underline">See all</Link>}
      >
        {contacts.length ? (
          <ul className="space-y-3">
            {contacts.map((contact) => (
              <li key={contact.id} className="rounded-md bg-surface-muted p-3">
                <p className="text-sm font-medium">{contact.name}</p>
                <p className="mt-1 line-clamp-1 text-xs text-muted">
                  {[contact.headline, contact.organization].filter(Boolean).join(" · ") || "No details yet"}
                </p>
                {contact.event_name ? (
                  <p className="mt-1 text-xs text-subtle">Met at {contact.event_name}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState>
            Add someone you meet at an event to start your private contact collection.
          </EmptyState>
        )}
      </Panel>

      <Button variant="secondary" className="w-full" onClick={() => void load()}>
        Refresh dashboard
      </Button>
    </div>
  );
}
