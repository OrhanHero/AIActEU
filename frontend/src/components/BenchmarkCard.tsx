import type { Benchmark } from "@/lib/toolsDirectory";

export function BenchmarkCard({ benchmark }: { benchmark: Benchmark }) {
  return (
    <a
      href={benchmark.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-foreground"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-serif-heading text-lg font-bold text-foreground transition-colors group-hover:text-primary">
            {benchmark.name}
          </h3>
          <p className="font-mono text-[11px] text-muted">{benchmark.organization}</p>
        </div>
        <span className="font-mono text-xs text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
          ↗
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{benchmark.description}</p>
      <div className="mt-2 border-t border-border pt-2.5 text-xs text-muted">
        <p>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">Misst:</span>{" "}
          {benchmark.misst}
        </p>
        <p className="mt-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">Turnus:</span>{" "}
          {benchmark.updateFrequency}
        </p>
      </div>
    </a>
  );
}
