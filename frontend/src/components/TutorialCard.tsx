import Link from "next/link";
import type { Tutorial } from "@/lib/tutorials";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }).format(
    new Date(iso)
  );
}

export function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  return (
    <Link
      href={`/tutorials/${tutorial.slug}`}
      className="group flex flex-col gap-3 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-foreground"
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
        <span className="font-semibold uppercase tracking-wider text-primary">{tutorial.level}</span>
        <time dateTime={tutorial.updatedAt} className="tabular-nums">
          {formatDate(tutorial.updatedAt)}
        </time>
      </div>
      <h3 className="font-serif-heading text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
        {tutorial.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted">{tutorial.summary}</p>
      <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[10px] text-muted">
        {tutorial.tags.map((tag) => (
          <span key={tag} className="rounded-sm border border-border bg-background px-2 py-0.5">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
