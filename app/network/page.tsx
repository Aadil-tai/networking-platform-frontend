"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ContactCard } from "@/components/contacts/contact-card";
import { ContactDetails } from "@/components/contacts/contact-details";
import { ContactForm } from "@/components/contacts/contact-form";
import { SignInPanel } from "@/components/auth/google-sign-in";
import {
  Button,
  EmptyState,
  ErrorState,
  FormField,
  LoadingState,
  PageHeading,
  Panel,
  inputClass,
} from "@/components/ui/ui";
import { contactsApi, eventsApi } from "@/lib/api/endpoints";
import { errorMessage, formatDate } from "@/lib/format";
import { useSession } from "@/lib/auth/session";
import type {
  Contact,
  ContactFilters,
  ContactInput,
  ContactOrdering,
  Event as EventRecord,
} from "@/types/api";

type FilterDraft = {
  q: string;
  event_id: string;
  organization: string;
  location: string;
  tag: string;
  is_favorite: "" | "true" | "false";
  ordering: ContactOrdering;
};

type FormMode = { kind: "create" } | { kind: "edit"; contact: Contact };

const initialFilters: FilterDraft = {
  q: "",
  event_id: "",
  organization: "",
  location: "",
  tag: "",
  is_favorite: "",
  ordering: "-updated_at",
};

const orderingOptions: { value: ContactOrdering; label: string }[] = [
  { value: "-updated_at", label: "Recently updated" },
  { value: "-created_at", label: "Recently added" },
  { value: "name", label: "Name A to Z" },
  { value: "-name", label: "Name Z to A" },
  { value: "-event_start_at", label: "Event date" },
];

export default function NetworkPage() {
  const { session, ready } = useSession();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [eventsError, setEventsError] = useState<string | null>(null);
  const [draft, setDraft] = useState<FilterDraft>(initialFilters);
  const [applied, setApplied] = useState<FilterDraft>(initialFilters);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [formMode, setFormMode] = useState<FormMode | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const apiFilters = useMemo<ContactFilters>(
    () => ({
      q: applied.q.trim() || undefined,
      event_id: applied.event_id || undefined,
      organization: applied.organization.trim() || undefined,
      location: applied.location.trim() || undefined,
      tag: applied.tag.trim() ? [applied.tag.trim()] : undefined,
      is_favorite:
        applied.is_favorite === "true"
          ? true
          : applied.is_favorite === "false"
            ? false
            : undefined,
      ordering: applied.ordering,
      page_size: 100,
    }),
    [applied],
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await contactsApi.list(apiFilters);
      setContacts(result.results);
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setLoading(false);
    }
  }, [apiFilters]);

  const loadEvents = useCallback(async () => {
    setEventsLoading(true);
    setEventsError(null);
    try {
      const result = await eventsApi.list({ page_size: 100 });
      setEvents(result.results);
    } catch (cause) {
      setEventsError(errorMessage(cause));
    } finally {
      setEventsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void load());
  }, [session, load]);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void loadEvents());
  }, [session, loadEvents]);

  const selected = contacts.find((contact) => contact.id === selectedId) ?? null;
  const hasFilters =
    Boolean(applied.q || applied.event_id || applied.organization || applied.location || applied.tag || applied.is_favorite) ||
    applied.ordering !== initialFilters.ordering;

  function setFilter<K extends keyof FilterDraft>(key: K, value: FilterDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await action();
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setBusy(false);
    }
  }

  function startCreate() {
    setFormMode({ kind: "create" });
    setSelectedId(null);
    setConfirmingDelete(false);
    setError(null);
    setNotice(null);
  }

  function startEdit(contact: Contact) {
    setFormMode({ kind: "edit", contact });
    setConfirmingDelete(false);
    setError(null);
    setNotice(null);
  }

  function saveContact(input: ContactInput) {
    void run(async () => {
      if (formMode?.kind === "edit") {
        const updated = await contactsApi.update(formMode.contact.id, input);
        setContacts((current) =>
          current.map((contact) => (contact.id === updated.id ? updated : contact)),
        );
        setSelectedId(updated.id);
        setFormMode(null);
        setNotice("Contact updated.");
        return;
      }

      const created = await contactsApi.create(input);
      setContacts((current) => [created, ...current.filter((contact) => contact.id !== created.id)]);
      setSelectedId(created.id);
      setFormMode(null);
      setNotice("Contact added.");
    });
  }

  function deleteContact() {
    if (!selected) return;
    const contactId = selected.id;
    void run(async () => {
      await contactsApi.delete(contactId);
      setContacts((current) => current.filter((contact) => contact.id !== contactId));
      setSelectedId(null);
      setConfirmingDelete(false);
      setNotice("Contact deleted.");
    });
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApplied({ ...draft });
    setSelectedId(null);
    setFormMode(null);
    setNotice(null);
  }

  function clearFilters() {
    setDraft(initialFilters);
    setApplied(initialFilters);
    setSelectedId(null);
  }

  if (!ready) return <LoadingState label="Preparing your contacts" />;

  if (!session) {
    return (
      <div>
        <PageHeading
          title="My Contacts"
          description="A private record of the people you meet at events."
        />
        <SignInPanel
          title="Sign in to manage your contacts"
          description="Save people, conversations, and follow-ups privately. The people you add do not need an account."
        />
      </div>
    );
  }

  if (formMode) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setFormMode(null)}
          className="mb-3 min-h-9 text-sm font-semibold text-primary underline"
        >
          Back to my contacts
        </button>
        <ContactForm
          key={formMode.kind === "edit" ? formMode.contact.id : "create"}
          events={events}
          initial={formMode.kind === "edit" ? formMode.contact : null}
          busy={busy}
          error={error}
          onSubmit={saveContact}
          onCancel={() => setFormMode(null)}
        />
      </div>
    );
  }

  if (selected) {
    return (
      <ContactDetails
        contact={selected}
        busy={busy}
        confirmingDelete={confirmingDelete}
        onBack={() => {
          setSelectedId(null);
          setConfirmingDelete(false);
        }}
        onEdit={() => startEdit(selected)}
        onRequestDelete={() => setConfirmingDelete(true)}
        onConfirmDelete={deleteContact}
        onCancelDelete={() => setConfirmingDelete(false)}
      />
    );
  }

  return (
    <div>
      <PageHeading
        title="My Contacts"
        description="A private record of people you meet, what you discussed, and what comes next."
        action={
          <Button size="sm" onClick={startCreate}>
            Add contact
          </Button>
        }
      />

      {notice ? (
        <div
          className="mb-4 rounded-md border border-success/30 bg-success/5 p-3 text-sm text-success"
          role="status"
        >
          {notice}
        </div>
      ) : null}
      {error ? (
        <div className="mb-4">
          <ErrorState message={error} onRetry={() => void load()} />
        </div>
      ) : null}

      <Panel
        title="Find a contact"
        description="Search by name, company, job title, or saved notes."
      >
        <form onSubmit={applyFilters} className="grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FormField label="Search">
              <input
                className={inputClass}
                placeholder="Name, company, job title, or note"
                value={draft.q}
                onChange={(event) => setFilter("q", event.target.value)}
              />
            </FormField>
          </div>
          <FormField label="Event" hint="Filtered by event name">
            <select
              className={inputClass}
              value={draft.event_id}
              onChange={(event) => setFilter("event_id", event.target.value)}
            >
              <option value="">All events</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.name} · {formatDate(event.start_at)}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Company">
            <input
              className={inputClass}
              placeholder="Company"
              value={draft.organization}
              onChange={(event) => setFilter("organization", event.target.value)}
            />
          </FormField>
          <FormField label="Location">
            <input
              className={inputClass}
              placeholder="Location"
              value={draft.location}
              onChange={(event) => setFilter("location", event.target.value)}
            />
          </FormField>
          <FormField label="Interest or tag">
            <input
              className={inputClass}
              placeholder="Tag"
              value={draft.tag}
              onChange={(event) => setFilter("tag", event.target.value)}
            />
          </FormField>
          <FormField label="Favorite">
            <select
              className={inputClass}
              value={draft.is_favorite}
              onChange={(event) =>
                setFilter("is_favorite", event.target.value as FilterDraft["is_favorite"])
              }
            >
              <option value="">All contacts</option>
              <option value="true">Favorites only</option>
              <option value="false">Not favorites</option>
            </select>
          </FormField>
          <FormField label="Sort">
            <select
              className={inputClass}
              value={draft.ordering}
              onChange={(event) =>
                setFilter("ordering", event.target.value as ContactOrdering)
              }
            >
              {orderingOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>
          <div className="flex items-end gap-2 sm:col-span-2">
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? "Searching..." : "Apply filters"}
            </Button>
            <Button type="button" variant="secondary" onClick={clearFilters} disabled={loading}>
              Clear
            </Button>
          </div>
        </form>
        {eventsLoading ? <p className="mt-3 text-xs text-subtle">Loading event names...</p> : null}
        {eventsError ? (
          <p className="mt-3 text-xs text-error">Event names are unavailable: {eventsError}</p>
        ) : null}
      </Panel>

      {loading ? (
        <LoadingState label="Loading contacts" />
      ) : contacts.length ? (
        <div>
          <p className="mb-2 text-xs text-muted">
            {contacts.length} saved {contacts.length === 1 ? "contact" : "contacts"}
          </p>
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onOpen={() => {
                setSelectedId(contact.id);
                setConfirmingDelete(false);
              }}
            />
          ))}
        </div>
      ) : (
        <div>
          <EmptyState>
            {hasFilters ? (
              <>
                No contacts match these filters. Try clearing them to see everyone you saved.
              </>
            ) : (
              <>
                Add people you meet at events and keep the conversation private. They do not need
                a platform account.
              </>
            )}
          </EmptyState>
          <div className="mt-3 flex gap-2">
            {hasFilters ? (
              <Button type="button" variant="secondary" className="flex-1" onClick={clearFilters}>
                Clear filters
              </Button>
            ) : null}
            <Button type="button" className="flex-1" onClick={startCreate}>
              Add contact
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
