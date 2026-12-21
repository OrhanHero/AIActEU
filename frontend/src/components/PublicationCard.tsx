import type { Publication } from "@/lib/publications";

function formatDate(iso: string) {
  if (/^\d{4}$/.test(iso)) return iso;
  if (/^\d{4}-\d{2}$/.test(iso)) {
    return new Intl.DateTimeFormat("de-DE", { month: "2-digit", year: "numeric" }).format(new Date(`${iso}-01`));
  }
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }).format(
    new Date(iso)
  );
}

export function PublicationCard({ publication }: { publication: Publication }) {
  return (
    <a
      href={publication.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-foreground"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-serif-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {publication.title}
        </h3>
        <span className="shrink-0 font-mono text-xs text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
          ↗
        </span>
      </div>
      <p className="font-mono text-[11px] text-muted">
        {publication.authors} · <time dateTime={publication.publishedDate}>{formatDate(publication.publishedDate)}</time>
      </p>
      <p className="text-sm leading-relaxed text-muted">{publication.summary}</p>
    </a>
  );
}
