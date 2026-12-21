"use client";

import { useState } from "react";
import { topModels, type TopModel } from "@/lib/topModels";
import { useLanguage } from "@/context/LanguageContext";

export function TopModelsLeaderboard() {
  const [expandedModel, setExpandedModel] = useState<number | null>(1);
  const { t } = useLanguage();

  return (
    <section className="my-12">
      {/* Section Header */}
      <div className="mb-6 flex flex-col gap-2 border-b-2 border-foreground pb-4">
        <div className="flex items-center gap-2.5 font-mono text-[11px]">
          <span className="font-bold uppercase tracking-[0.14em] text-primary">
            {t("leaderboardBadge")}
          </span>
          <span className="text-border">/</span>
          <span className="text-muted">2026</span>
        </div>
        <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("leaderboardTitle")}
        </h2>
        <p className="text-sm leading-relaxed text-muted">{t("leaderboardDesc")}</p>
      </div>

      {/* Hairline-Divided Leaderboard Rows */}
      <div className="divide-y divide-border border-y border-border bg-surface">
        {topModels.map((model: TopModel) => {
          const isExpanded = expandedModel === model.rank;

          return (
            <div key={model.name} className="transition-colors">
              <div
                onClick={() => setExpandedModel(isExpanded ? null : model.rank)}
                className="flex cursor-pointer flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-surface-hover/60"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`w-7 font-mono text-sm font-bold tabular-nums ${
                      model.rank <= 3 ? "text-primary" : "text-muted"
                    }`}
                  >
                    {String(model.rank).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-serif-heading text-lg font-bold text-foreground">
                        {model.name}
                      </h3>
                      <span className="font-mono text-xs text-muted">{model.provider}</span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {model.benchmarkHighlights}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-muted">
                    {t("cutoffLabel")}: <strong className="text-foreground">{model.cutoff}</strong>
                  </span>

                  <span
                    className={`rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium ${
                      model.license === "Open-Weight"
                        ? "border-emerald-600/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400"
                        : "border-border bg-background text-muted"
                    }`}
                  >
                    {model.license}
                  </span>

                  <button
                    type="button"
                    aria-label="Details umschalten"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border text-muted transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`transition-transform duration-150 ${isExpanded ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-border bg-background/60 px-5 py-5 sm:px-8">
                  <p className="mb-4 border-l-2 border-primary pl-3 text-xs leading-relaxed text-foreground">
                    <strong className="font-mono uppercase tracking-wider text-primary">
                      {t("strengthsLabel")}:{" "}
                    </strong>
                    {model.strengths}
                  </p>

                  <h4 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    {t("sourcesBreakdown")}
                  </h4>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-sm border border-border bg-surface p-3.5">
                      <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {t("webSources")}
                      </div>
                      <p className="text-xs leading-relaxed text-muted">{model.dataSources.web}</p>
                    </div>
                    <div className="rounded-sm border border-border bg-surface p-3.5">
                      <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {t("bookSources")}
                      </div>
                      <p className="text-xs leading-relaxed text-muted">{model.dataSources.books}</p>
                    </div>
                    <div className="rounded-sm border border-border bg-surface p-3.5">
                      <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {t("codeSources")}
                      </div>
                      <p className="text-xs leading-relaxed text-muted">{model.dataSources.code}</p>
                    </div>
                    <div className="rounded-sm border border-border bg-surface p-3.5">
                      <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {t("mediaSources")}
                      </div>
                      <p className="text-xs leading-relaxed text-muted">{model.dataSources.media}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
