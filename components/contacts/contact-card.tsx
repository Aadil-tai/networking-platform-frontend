import { Pill } from "@/components/ui/ui";
import { formatDate, initials } from "@/lib/format";
import type { Contact } from "@/types/api";

export function ContactCard({
  contact,
  onOpen,
}: {
  contact: Contact;
  onOpen: () => void;
}) {
  const subtitle = [contact.headline, contact.organization].filter(Boolean).join(" · ");

  return (
    <button
      type="button"
      onClick={onOpen}
      className="mb-3 block w-full rounded-lg border border-line bg-surface p-4 text-left shadow-sm transition-colors hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/20"
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-pill text-sm font-semibold ${
            contact.photo_url
              ? "border border-line bg-cover bg-center bg-surface-muted"
              : "bg-primary/10 text-primary"
          }`}
          style={
            contact.photo_url
              ? { backgroundImage: `url("${contact.photo_url}")` }
              : undefined
          }
        >
          {contact.photo_url ? null : initials(contact.name)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="truncate text-sm font-semibold">{contact.name}</p>
            {contact.is_favorite ? <Pill tone="primary">Favorite</Pill> : null}
          </div>
          <p className="mt-1 truncate text-xs leading-5 text-muted">
            {subtitle || "Add a job title or company to remember the context."}
          </p>
          <p className="mt-2 text-xs text-subtle">
            {contact.event_name
              ? `Met at ${contact.event_name}${contact.event_start_at ? ` · ${formatDate(contact.event_start_at)}` : ""}`
              : "No event linked"}
          </p>
          {contact.tags.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {contact.tags.slice(0, 3).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
              {contact.tags.length > 3 ? <Pill>+{contact.tags.length - 3}</Pill> : null}
            </div>
          ) : null}
          <p className="mt-3 text-xs font-semibold text-primary">View details</p>
        </div>
      </div>
    </button>
  );
}
