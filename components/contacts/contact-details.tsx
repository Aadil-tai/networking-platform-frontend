import { Button, DetailRow, Panel, Pill } from "@/components/ui/ui";
import { formatDate, initials } from "@/lib/format";
import type { Contact } from "@/types/api";

function valueOrDash(value: string) {
  return value.trim() ? value : "-";
}

export function ContactDetails({
  contact,
  busy,
  confirmingDelete,
  onBack,
  onEdit,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}: {
  contact: Contact;
  busy: boolean;
  confirmingDelete: boolean;
  onBack: () => void;
  onEdit: () => void;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
}) {
  const eventLabel = contact.event_name
    ? `${contact.event_name}${contact.event_start_at ? ` · ${formatDate(contact.event_start_at)}` : ""}`
    : "No event linked";

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-3 min-h-9 text-sm font-semibold text-primary underline"
      >
        Back to my contacts
      </button>
      <Panel
        title={contact.name}
        description={[contact.headline, contact.organization].filter(Boolean).join(" · ") || "Contact details"}
        action={contact.is_favorite ? <Pill tone="primary">Favorite</Pill> : undefined}
      >
        <div className="mb-4 flex items-center gap-3 rounded-md bg-surface-muted p-3">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-pill text-base font-semibold ${
              contact.photo_url
                ? "border border-line bg-cover bg-center bg-surface-muted"
                : "bg-primary text-white"
            }`}
            style={
              contact.photo_url
                ? { backgroundImage: `url("${contact.photo_url}")` }
                : undefined
            }
          >
            {contact.photo_url ? null : initials(contact.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{contact.name}</p>
            <p className="mt-0.5 truncate text-xs text-muted">{eventLabel}</p>
          </div>
        </div>

        <div className="mb-2">
          <DetailRow label="Job title" value={valueOrDash(contact.headline)} />
          <DetailRow label="Company" value={valueOrDash(contact.organization)} />
          <DetailRow label="Location" value={valueOrDash(contact.location)} />
          <DetailRow
            label="Email"
            value={
              contact.email ? (
                <a className="break-all text-primary underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              ) : (
                "-"
              )
            }
          />
          <DetailRow label="Phone" value={valueOrDash(contact.phone)} />
          <DetailRow
            label="LinkedIn"
            value={
              contact.linkedin_url ? (
                <a
                  className="break-all text-primary underline"
                  href={contact.linkedin_url}
                  rel="noreferrer"
                  target="_blank"
                >
                  Open profile
                </a>
              ) : (
                "-"
              )
            }
          />
          <DetailRow label="Met at" value={eventLabel} />
          <DetailRow label="How we met" value={valueOrDash(contact.how_we_met)} />
        </div>

        {contact.tags.length ? (
          <div className="border-b border-line py-3">
            <p className="mb-2 text-xs text-muted">Interests & background</p>
            <div className="flex flex-wrap gap-1.5">
              {contact.tags.map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-3 space-y-3">
          <div>
            <p className="mb-1 text-xs font-semibold text-muted">Conversation notes</p>
            <p className="whitespace-pre-wrap text-sm leading-6">
              {valueOrDash(contact.what_we_discussed)}
            </p>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold text-muted">Follow-up notes</p>
            <p className="whitespace-pre-wrap text-sm leading-6">
              {valueOrDash(contact.follow_up_notes)}
            </p>
          </div>
        </div>

        {confirmingDelete ? (
          <div className="mt-4 rounded-md border border-error/30 bg-error/5 p-3">
            <p className="text-sm leading-5 text-error">Delete this contact? This cannot be undone.</p>
            <div className="mt-3 flex gap-2">
              <Button type="button" variant="danger" disabled={busy} onClick={onConfirmDelete}>
                {busy ? "Deleting..." : "Delete contact"}
              </Button>
              <Button type="button" variant="secondary" disabled={busy} onClick={onCancelDelete}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex gap-2">
            <Button type="button" className="flex-1" onClick={onEdit} disabled={busy}>
              Edit / update notes
            </Button>
            <Button type="button" variant="danger" onClick={onRequestDelete} disabled={busy}>
              Delete
            </Button>
          </div>
        )}
      </Panel>
    </div>
  );
}
