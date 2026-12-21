import type { Metadata } from "next";
import Link from "next/link";
import { aaChangelog } from "@/lib/ai-analysis-changelog";
import { KiAnalyseTabs } from "@/components/KiAnalyseTabs";
import { GlassCard } from "@/components/ui/GlassCard";

export const metadata: Metadata = {
  title: "KI-Analyse & Benchmarks | Artificial Analysis | AIActEU",
  description:
    "Unabhängige Benchmarks, Leistungsindizes und Modellvergleiche von Artificial Analysis – Intelligence Index, Coding Agent Index, Kosten, Geschwindigkeit und mehr.",
  keywords: [
    "KI Benchmarks",
    "Artificial Analysis",
    "Intelligence Index v5",
    "LLM Vergleich",
    "KI Modell Analyse",
    "Coding Agent Index",
    "GPT-6 Astra",
    "Gemini 4 Carbon",
    "Mistral Large 4",
    "Claude Opus 5",
    "EU AI Act",
  ],
};

const typeLabelMap: Record<string, string> = {
  article: "Artikel",
  model: "Modell",
  benchmark: "Benchmark",
  update: "Update",
};

const typeColorMap: Record<string, string> = {
  article: "text-primary bg-primary/5 border-primary/25",
  model: "text-foreground bg-surface-hover border-border",
  benchmark: "text-accent bg-accent/5 border-accent/25",
  update: "text-emerald-700 dark:text-emerald-400 bg-emerald-500/5 border-emerald-600/25",
};

export default function KiAnalysePage() {
  const changelog = aaChangelog.slice(0, 10);

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="editorial-rule mb-8 pt-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              KI-Analyse &amp; Benchmarks · Quelle: Artificial Analysis
            </span>
            <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              Unabhängige KI-Modellanalyse
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted">
              Benchmarks, Leistungsindizes und Kosten-Latenz-Vergleiche von{" "}
              <Link
                href="https://artificialanalysis.ai/de"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Artificial Analysis ↗
              </Link>
              . Alle Einträge verlinken direkt auf die Originalmethodik.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="https://artificialanalysis.ai/de/models/recommend"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-foreground px-4 py-2.5 font-mono text-xs font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Modell-Berater ↗
            </Link>
            <Link
              href="https://artificialanalysis.ai/de/changelog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-border bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-foreground"
            >
              Changelog ↗
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        {/* Hauptinhalt mit Tabs */}
        <KiAnalyseTabs />

        {/* Rechte Spalte: Modell-Berater + Changelog */}
        <aside className="flex flex-col gap-8">
          <GlassCard className="p-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
              Interaktive Kriterien-Matrix
            </span>
            <h3 className="font-serif-heading mt-1 text-lg font-bold text-foreground">
              Modell-Empfehlung
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Gegenüberstellung von Frontier- und Open-Weight-Modellen anhand von Intelligenzindex,
              Inferenzlatenz und Token-Kosten.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="https://artificialanalysis.ai/de/models/recommend"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Modell-Berater starten ↗
              </Link>
              <Link
                href="https://artificialanalysis.ai/de/leaderboards/models"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm border border-border bg-background px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-foreground"
              >
                LLM-Bestenliste ↗
              </Link>
            </div>
          </GlassCard>

          <section className="border-t-2 border-foreground pt-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-foreground">
                Neuester Changelog
              </h3>
              <Link
                href="https://artificialanalysis.ai/de/changelog"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-semibold text-primary hover:underline"
              >
                Alle →
              </Link>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {changelog.map((entry, idx) => (
                <Link
                  key={idx}
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block py-3 transition-colors hover:bg-surface-hover/50"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        typeColorMap[entry.type] ?? "border-border text-muted"
                      }`}
                    >
                      {typeLabelMap[entry.type] ?? entry.type}
                    </span>
                    <time className="font-mono text-[10px] tabular-nums text-muted">
                      {entry.dateLabel}
                    </time>
                  </div>
                  <p className="text-xs font-semibold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2">
                    {entry.title}
                  </p>
                  {entry.intelligenceIndex !== undefined && (
                    <span className="mt-1 block font-mono text-[10px] text-muted">
                      Intelligence Index: <strong className="text-primary">{entry.intelligenceIndex}</strong>
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
