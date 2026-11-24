"use client";

import { useState, type FormEvent } from "react";
import { LinkedInQrScanner } from "@/components/contacts/linkedin-qr-scanner";
import { SelfieCapture } from "@/components/contacts/selfie-capture";
import { Button, ErrorState, FormField, Panel, inputClass } from "@/components/ui/ui";
import { formatDate } from "@/lib/format";
import type { Contact, ContactInput, Event as EventRecord } from "@/types/api";

type FormValues = {
  name: string;
  photo: File | null;
  remove_photo: boolean;
  headline: string;
  organization: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  event_id: string;
  how_we_met: string;
  what_we_discussed: string;
  follow_up_notes: string;
  tags: string;
  is_favorite: boolean;
};

function valuesFromContact(contact: Contact | null): FormValues {
  return {
    name: contact?.name ?? "",
    photo: null,
    remove_photo: false,
    headline: contact?.headline ?? "",
    organization: contact?.organization ?? "",
    location: contact?.location ?? "",
    email: contact?.email ?? "",
    phone: contact?.phone ?? "",
    linkedin_url: contact?.linkedin_url ?? "",
    event_id: contact?.event_id ?? "",
    how_we_met: contact?.how_we_met ?? "",
    what_we_discussed: contact?.what_we_discussed ?? "",
    follow_up_notes: contact?.follow_up_notes ?? "",
    tags: contact?.tags.join(", ") ?? "",
    is_favorite: contact?.is_favorite ?? false,
  };
}

function splitTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function ContactForm({
  events,
  initial,
  busy,
  error,
  onSubmit,
  onCancel,
}: {
  events: EventRecord[];
  initial: Contact | null;
  busy: boolean;
  error: string | null;
  onSubmit: (input: ContactInput) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<FormValues>(() => valuesFromContact(initial));

  function set<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = values.name.trim();
    if (!name) return;
    onSubmit({
      name,
      photo: values.photo,
      remove_photo: values.remove_photo,
      headline: values.headline.trim(),
      organization: values.organization.trim(),
      location: values.location.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      linkedin_url: values.linkedin_url.trim(),
      event_id: values.event_id || null,
      how_we_met: values.how_we_met.trim(),
      what_we_discussed: values.what_we_discussed.trim(),
      follow_up_notes: values.follow_up_notes.trim(),
      tags: splitTags(values.tags),
      is_favorite: values.is_favorite,
    });
  }

  return (
    <Panel
      title={initial ? "Edit contact" : "Add contact"}
      description="This collection is private to you. The person you add does not need an account."
    >
      {error ? (
        <div className="mb-4">
          <ErrorState message={error} />
        </div>
      ) : null}
      <form onSubmit={submit} className="space-y-3">
        <FormField label="Name">
          <input
            className={inputClass}
            required
            maxLength={255}
            autoComplete="off"
            placeholder="Who did you meet?"
            value={values.name}
            onChange={(event) => set("name", event.target.value)}
          />
        </FormField>

        <div>
          <span className="mb-1 block text-xs font-semibold text-muted">Photo</span>
          {initial?.photo_url && !values.remove_photo ? (
            <div className="mb-2 flex items-center gap-3">
              <span
                className="h-12 w-12 shrink-0 rounded-pill border border-line bg-cover bg-center bg-surface-muted"
                style={{ backgroundImage: `url("${initial.photo_url}")` }}
              />
              <span className="text-xs text-muted">Current photo</span>
            </div>
          ) : null}
          <input
            className={`${inputClass} min-h-11`}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy || values.remove_photo}
            onChange={(event) => {
              const photo = event.target.files?.[0] ?? null;
              setValues((current) => ({
                ...current,
                photo,
                remove_photo: photo ? false : current.remove_photo,
              }));
            }}
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <SelfieCapture
              disabled={busy || values.remove_photo}
              onCapture={(photo) =>
                setValues((current) => ({ ...current, photo, remove_photo: false }))
              }
            />
            {values.photo ? (
              <span className="min-w-0 truncate text-xs text-muted">
                Selected: {values.photo.name}
              </span>
            ) : null}
          </div>
          {initial?.photo_url ? (
            <label className="mt-2 flex min-h-10 items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                disabled={busy}
                checked={values.remove_photo}
                onChange={(event) => {
                  const remove_photo = event.target.checked;
                  setValues((current) => ({
                    ...current,
                    photo: remove_photo ? null : current.photo,
                    remove_photo,
                  }));
                }}
              />
              Remove current photo
            </label>
          ) : null}
          <span className="mt-1 block text-xs text-subtle">
            Optional. Upload a JPEG, PNG, or WebP up to 5 MB, or take a selfie.
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Company">
            <input
              className={inputClass}
              maxLength={255}
              autoComplete="off"
              placeholder="Company or team"
              value={values.organization}
              onChange={(event) => set("organization", event.target.value)}
            />
          </FormField>
          <FormField label="Job title">
            <input
              className={inputClass}
              maxLength={160}
              autoComplete="off"
              placeholder="Role or headline"
              value={values.headline}
              onChange={(event) => set("headline", event.target.value)}
            />
          </FormField>
        </div>

        <FormField label="Event where you met" hint="Optional. Events you can access are shown by name.">
          <select
            className={inputClass}
            value={values.event_id}
            onChange={(event) => set("event_id", event.target.value)}
          >
            <option value="">No event linked</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name} · {formatDate(event.start_at)}
              </option>
            ))}
          </select>
        </FormField>

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Email" hint="Only if they shared it">
            <input
              className={inputClass}
              type="email"
              maxLength={255}
              autoComplete="off"
              placeholder="name@example.com"
              value={values.email}
              onChange={(event) => set("email", event.target.value)}
            />
          </FormField>
          <FormField label="Phone" hint="Only if they shared it">
            <input
              className={inputClass}
              type="tel"
              maxLength={50}
              autoComplete="off"
              placeholder="+1 555 000 0000"
              value={values.phone}
              onChange={(event) => set("phone", event.target.value)}
            />
          </FormField>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Location">
            <input
              className={inputClass}
              maxLength={255}
              autoComplete="off"
              placeholder="City or region"
              value={values.location}
              onChange={(event) => set("location", event.target.value)}
            />
          </FormField>
          <FormField label="LinkedIn" hint="Optional public profile link">
            <div className="space-y-2">
              <input
                className={inputClass}
                type="url"
                maxLength={500}
                autoComplete="off"
                placeholder="https://linkedin.com/in/..."
                value={values.linkedin_url}
                onChange={(event) => set("linkedin_url", event.target.value)}
              />
              <LinkedInQrScanner
                disabled={busy}
                onScan={(url) => set("linkedin_url", url)}
              />
            </div>
          </FormField>
        </div>

        <FormField label="Interests or professional background" hint="Comma separated, for example: product, AI, climate">
          <input
            className={inputClass}
            autoComplete="off"
            placeholder="product, AI, climate"
            value={values.tags}
            onChange={(event) => set("tags", event.target.value)}
          />
        </FormField>

        <FormField label="How you met">
          <textarea
            className={`${inputClass} min-h-20 resize-y`}
            maxLength={10000}
            placeholder="A short note about the introduction"
            value={values.how_we_met}
            onChange={(event) => set("how_we_met", event.target.value)}
          />
        </FormField>

        <FormField label="Conversation notes">
          <textarea
            className={`${inputClass} min-h-24 resize-y`}
            maxLength={10000}
            placeholder="What did you talk about?"
            value={values.what_we_discussed}
            onChange={(event) => set("what_we_discussed", event.target.value)}
          />
        </FormField>

        <FormField label="Follow-up notes" hint="A reminder for the next conversation">
          <textarea
            className={`${inputClass} min-h-24 resize-y`}
            maxLength={10000}
            placeholder="Send the article, book a call, follow up next week..."
            value={values.follow_up_notes}
            onChange={(event) => set("follow_up_notes", event.target.value)}
          />
        </FormField>

        <label className="flex min-h-11 items-center gap-3 rounded-md border border-line px-3 text-sm">
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            checked={values.is_favorite}
            onChange={(event) => set("is_favorite", event.target.checked)}
          />
          Mark as favorite
        </label>

        <div className="flex gap-2 pt-1">
          <Button type="submit" className="flex-1" disabled={busy}>
            {busy ? "Saving..." : initial ? "Save changes" : "Add contact"}
          </Button>
          <Button type="button" variant="secondary" disabled={busy} onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Panel>
  );
}
