"use client";

import { useMemo, useState } from "react";
import dataset from "@/data/sme_compliance_eval_v1.json";
import baselineReport from "@/data/baseline_eval_v1.json";

type TierKey = "prohibited" | "high_risk" | "limited_transparency" | "minimal";

const tierLabels: Record<TierKey, string> = {
  prohibited: "Verboten (Art. 5)",
  high_risk: "Hochrisiko (Anhang III)",
  limited_transparency: "Transparenz (Art. 50)",
  minimal: "Minimal",
};

const tierBadgeClasses: Record<TierKey, string> = {
  prohibited: "border-rose-500/30 bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300",
  high_risk: "border-amber-500/30 bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300",
  limited_transparency: "border-blue-500/30 bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300",
  minimal: "border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300",
};

const strategies = [
  {
    id: "zero_shot",
    name: "Zero-Shot",
    desc: "Direkte Klassifikationsanweisung ohne Beispiele oder Gesetzestext-Auszüge.",
  },
  {
    id: "few_shot",
    name: "Few-Shot (4 Exemplare)",
    desc: "Ein Referenzbeispiel je Risikoklasse vor dem eigentlichen Ziel-Fall.",
  },
  {
    id: "schema_constrained",
    name: "Schema-Constrained JSON",
    desc: "Striktes JSON-Ausgabeschema mit Risikoklasse, Artikeln und Begründung.",
  },
  {
    id: "rag_grounded",
    name: "RAG-Grounded (EUR-Lex)",
    desc: "Expliziter Gesetzestext-Digest zur Verordnung (EU) 2024/1689 direkt im Kontext.",
  },
  {
    id: "agentic_verifier",
    name: "Agentic Two-Pass Verifier",
    desc: "Entwurfsklassifikation mit zweitem Selbstprüfschritt gegen Überregulierung.",
  },
];

const labels: TierKey[] = ["prohibited", "high_risk", "limited_transparency", "minimal"];

export function ResearchBenchmarkExplorer() {
  const [activeView, setActiveView] = useState<"cases" | "matrix" | "strategies">("cases");
  const [sectorFilter, setSectorFilter] = useState<string>("Alle");
  const [tierFilter, setTierFilter] = useState<string>("Alle");
  const [expandedId, setExpandedId] = useState<string | null>("CASE-05");

  const sectors = useMemo(
    () => ["Alle", ...Array.from(new Set(dataset.cases.map((c) => c.sector)))],
    []
  );

  const baselineById = useMemo(
    () => new Map(baselineReport.cases.map((r) => [r.id, r])),
    []
  );

  const filteredCases = useMemo(
    () =>
      dataset.cases.filter((c) => {
        const sOk = sectorFilter === "Alle" || c.sector === sectorFilter;
        const tOk = tierFilter === "Alle" || c.expected_tier === tierFilter;
        return sOk && tOk;
      }),
    [sectorFilter, tierFilter]
  );

  const metrics = baselineReport.metrics;
  const confusion = metrics.confusion_matrix as Record<string, Record<string, number>>;

  return (
    <div className="space-y-8">
      {/* KPI Strip from real computed baseline report */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted">Benchmark-Fälle</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
            {metrics.total_cases}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">4 Sektoren · 4 Risikoklassen</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted">Baseline Accuracy</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
            {(metrics.accuracy * 100).toFixed(1)} %
          </p>
          <p className="mt-0.5 text-[11px] text-muted">
            {metrics.correct_predictions} / {metrics.total_cases} korrekt
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted">Macro-F1</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
            {metrics.macro_f1.toFixed(4)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">Ungewichtet über 4 Klassen</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted">Mean Article Jaccard</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
            {metrics.mean_article_jaccard.toFixed(4)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">
            Containment {(metrics.article_containment_rate * 100).toFixed(0)} %
          </p>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Benchmark-Explorer Ansichten"
        className="flex flex-wrap gap-6 border-b border-border"
      >
        {[
          { id: "cases" as const, label: `${metrics.total_cases} Referenzfälle (${filteredCases.length})` },
          { id: "matrix" as const, label: "4×4-Konfusionsmatrix" },
          { id: "strategies" as const, label: "5 Prompting-Strategien" },
        ].map((tab) => {
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveView(tab.id)}
              className={`-mb-px border-b-2 pb-3 text-sm transition-colors ${
                active
                  ? "border-foreground font-medium text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* View 1: Filterable 24-Case Explorer */}
      {activeView === "cases" && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {sectors.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSectorFilter(s)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    sectorFilter === s
                      ? "border-foreground bg-foreground text-background font-medium"
                      : "border-border bg-surface text-muted hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <select
              aria-label="Nach Risikoklasse filtern"
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-foreground"
            >
              <option value="Alle">Alle Risikoklassen</option>
              {labels.map((lbl) => (
                <option key={lbl} value={lbl}>
                  {tierLabels[lbl]}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-border rounded-lg border border-border bg-surface">
            {filteredCases.map((c) => {
              const tier = c.expected_tier as TierKey;
              const evalRow = baselineById.get(c.id);
              const isOpen = expandedId === c.id;
              return (
                <div key={c.id} className="p-4 sm:p-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : c.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-wrap items-center justify-between gap-3 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                        <span className="font-mono font-semibold text-foreground">{c.id}</span>
                        <span>·</span>
                        <span>{c.sector}</span>
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                        {c.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${tierBadgeClasses[tier]}`}
                      >
                        {tierLabels[tier]}
                      </span>
                      <span className="font-mono text-xs text-muted">{isOpen ? "−" : "+"}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
                      <p className="leading-relaxed text-muted">{c.description_de}</p>
                      <p className="rounded-md bg-surface-hover/70 px-3 py-2 text-xs leading-relaxed text-foreground">
                        <strong>KMU-Einordnung:</strong> {c.sme_rationale_de}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                        <span>
                          <strong className="text-foreground">Rechtsgrundlage:</strong>{" "}
                          {c.eur_lex_reference}
                        </span>
                        {evalRow && (
                          <span className="font-mono text-foreground">
                            Baseline: {evalRow.tier_correct ? "PASS" : "FAIL"} · Jaccard{" "}
                            {evalRow.article_jaccard.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {c.expected_articles.map((art) => (
                          <span
                            key={art}
                            className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground"
                          >
                            {art}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* View 2: 4x4 Confusion Matrix */}
      {activeView === "matrix" && (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            Zeilen zeigen die erwartete Risikoklasse (Ground Truth), Spalten die Vorhersage des
            deterministischen Baseline-Modells (<code className="font-mono text-xs">{baselineReport.model}</code>).
            Hinweis zum Jaccard-Wert <strong>{metrics.mean_article_jaccard.toFixed(4).replace(".", ",")}</strong>: Bei den 6 verbotenen Fällen (Art. 5)
            gibt die abwärtskompatible Rule-Engine konservativ zusätzlich Art. 9, 10 und 14 aus
            (Einzel-Jaccard 0,25) – ein bewusst dokumentierter Befund gegen reine Containment-Metriken.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="px-4 py-3 font-medium">Erwartet \ Vorhergesagt</th>
                  {labels.map((lbl) => (
                    <th key={lbl} className="px-4 py-3 text-right font-mono font-medium">
                      {lbl}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {labels.map((rowLbl) => (
                  <tr key={rowLbl}>
                    <td className="px-4 py-3 font-mono font-medium text-foreground">{rowLbl}</td>
                    {labels.map((colLbl) => {
                      const val = confusion[rowLbl]?.[colLbl] ?? 0;
                      const isDiag = rowLbl === colLbl;
                      return (
                        <td
                          key={colLbl}
                          className={`px-4 py-3 text-right font-mono tabular-nums ${
                            isDiag && val > 0
                              ? "bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
                              : "text-muted"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View 3: 5 Prompting Strategies */}
      {activeView === "strategies" && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {strategies.map((st, idx) => (
              <div key={st.id} className="rounded-lg border border-border bg-surface p-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                  <span className="font-semibold text-foreground">{st.id}</span>
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-foreground">{st.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{st.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="mb-2 text-xs font-medium text-foreground">
              Live gegen OpenAI-Modelle reproduzieren (optional mit <code className="font-mono">OPENAI_API_KEY</code>):
            </p>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-muted">
              {`python -m aiact.cli --run-benchmark --adapter openai --unstructured --strategy rag_grounded --model gpt-4o-mini --output results.json --markdown-out report.md`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
