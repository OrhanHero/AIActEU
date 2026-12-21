import Link from "next/link";

interface BenchmarkSectionProps {
  id: string;
  icon?: string;
  title: string;
  description: string;
  hashLink: string;
  badge?: string;
  badgeColor?: "blue" | "purple" | "emerald" | "amber" | "rose" | "cyan";
  isNew?: boolean;
}

export function ArtificialAnalysisBenchmarkCard({
  id,
  title,
  description,
  hashLink,
  badge,
  isNew = false,
}: BenchmarkSectionProps) {
  return (
    <div
      id={id}
      className="group flex flex-col justify-between gap-3 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-foreground"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
          <span className="font-semibold uppercase tracking-wider text-primary">
            {badge ?? "Benchmark"}
          </span>
          {isNew && (
            <span className="rounded-sm border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-bold uppercase tracking-wider text-accent">
              Neu
            </span>
          )}
        </div>

        <h3 className="font-serif-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>

        <p className="text-xs leading-relaxed text-muted">{description}</p>
      </div>

      <Link
        href={hashLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 border-t border-border pt-3 font-mono text-[11px] font-semibold text-primary hover:underline"
      >
        <span>Auf Artificial Analysis ansehen</span>
        <span aria-hidden>↗</span>
      </Link>
    </div>
  );
}
