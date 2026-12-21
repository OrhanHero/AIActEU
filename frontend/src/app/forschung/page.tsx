import type { Metadata } from "next";
import Link from "next/link";
import { ResearchBenchmarkExplorer } from "@/components/ResearchBenchmarkExplorer";

export const metadata: Metadata = {
  title: "Forschung & Methodik",
  description:
    "Working Paper, 32-Fälle-Benchmark-Datensatz (inkl. Art.-6(3)-Ausnahmen), statistische Evaluierungs-Engine und Forschungsfragen (RQ1–RQ3) zum EU AI Act (EU 2024/1689).",
};

const rubric = [
  {
    dimension: "Nachvollziehbarkeit & Auditierbarkeit",
    metric: "Schema-Validität & Quellen-Provenance",
    target: "100 % valide JSON-Schemas; 0 unbelegte Aussagen",
  },
  {
    dimension: "Faktische & regulatorische Präzision",
    metric: "Accuracy, Macro-F1 & Artikel-Zuordnung",
    target: "≥ 95 % Präzision im Referenz-Testset",
  },
  {
    dimension: "Quellentreue (Citation Fidelity)",
    metric: "Article-Jaccard & Halluzinationsrate",
    target: "< 2 % nicht belegte Behauptungen",
  },
  {
    dimension: "Menschliche Aufsicht (Art. 14 / 50)",
    metric: "Kennzeichnung & Eingriffspunkte",
    target: "Trennung: Primärquelle / Geprüft / KI-Analyse",
  },
  {
    dimension: "Wirtschaftlichkeit für KMU",
    metric: "Kosten pro Aufgabe & Latenz",
    target: "Transparentes Kosten-Qualitäts-Verhältnis",
  },
];

const bibtex = `@software{kahraman2026aiacteu,
  author       = {Kahraman, Orhan},
  title        = {{AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance}},
  year         = {2026},
  version      = {1.0.1},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25471316},
  url          = {https://doi.org/10.5281/zenodo.25471316},
  license      = {MIT}
}`;

export default function ForschungPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <p className="mb-3 font-mono text-xs text-muted">
          Angewandte Forschung · EU AI Act (EU 2024/1689) · Version 1.0
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Forschung, Benchmark &amp; Methodik
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          AIActEU untersucht an der Schnittstelle von Betriebswirtschaftslehre (Steuerberatung,
          Unternehmensplanung &amp; Controlling), digitalen Geschäftsmodellen und KI-Regulierung,
          wie agentische LLM-Workflows in KMU und Kanzleien nachvollziehbar, präzise und
          rechtskonform evaluiert werden können.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/AIActEU_Working_Paper_v1.0.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background transition-opacity hover:opacity-85"
          >
            Working Paper (PDF) ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/WORKING_PAPER.md"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Markdown ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/benchmarks/sme_compliance_eval_v1.json"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Dataset JSON (32 Fälle) ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/results/BASELINE_EVAL_REPORT.md"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Baseline Report ↗
          </a>
          <a
            href="https://doi.org/10.5281/zenodo.25471316"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:bg-surface-hover flex items-center"
          >
            DOI: 10.5281/zenodo.25471316 ↗
          </a>
        </div>
      </header>

      {/* Interactive Benchmark Explorer */}
      <section className="border-b border-border py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Interaktiver Benchmark-Explorer
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Reale Ergebnisse des deterministischen Baseline-Laufs auf dem anonymisierten
            32-Fälle-Datensatz für KMU, Controlling und Steuerberatung (inkl. Art.-6(3)-Ausnahmen).
          </p>
        </div>
        <ResearchBenchmarkExplorer />
      </section>

      {/* Forschungsfragen */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Leitende Forschungsfragen
        </h2>
        <div className="mt-6 space-y-5">
          {[
            {
              code: "RQ1",
              title: "Prozess- & Controlling-Integration",
              text: "Welche wiederkehrenden Analyse-, Planungs- und Compliance-Aufgaben in KMU und Steuer-/Unternehmensberatungen profitieren messbar von agentischen LLM-Workflows unter Wahrung menschlicher Aufsicht (Art. 14)?",
            },
            {
              code: "RQ2",
              title: "Regulatorische Operationalisierung",
              text: "Wie lassen sich Pflichten der Verordnung (EU) 2024/1689 (Art. 5, Anhang III, Art. 27 FRIA, Art. 50, Art. 53) in schlanke, maschinenlesbare Artefakte für KMU ohne eigene Rechtsabteilung übersetzen?",
            },
            {
              code: "RQ3",
              title: "Methodische LLM- & Prompt-Evaluierung",
              text: "Wie schneiden Zero-Shot-, Few-Shot-, Schema-gebundene, quellenverankerte (RAG) und zweistufige agentische Workflows hinsichtlich Accuracy, Macro-F1 und Artikel-Jaccard ab?",
            },
          ].map((rq) => (
            <div key={rq.code} className="grid gap-2 border-t border-border pt-4 sm:grid-cols-[72px_1fr]">
              <span className="font-mono text-xs font-semibold text-foreground">{rq.code}</span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{rq.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{rq.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Evaluierungs-Rubrik */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Evaluierungs-Rubrik
        </h2>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted">
                <th className="px-4 py-3 font-medium">Dimension</th>
                <th className="px-4 py-3 font-medium">Messgröße</th>
                <th className="px-4 py-3 font-medium">Zielwert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rubric.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-4 py-3 font-medium text-foreground">{row.dimension}</td>
                  <td className="px-4 py-3 text-muted">{row.metric}</td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Akademischer Kontext & Zitieren */}
      <section className="py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Akademischer Kontext &amp; Zitieren
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div className="space-y-1.5 text-sm text-muted">
            <p className="font-semibold text-foreground">Orhan Kahraman</p>
            <p>Bachelorstudent (B.A. Betriebswirtschaftslehre – Steuerberatung, 5. Semester)</p>
            <p>IU Internationale Hochschule</p>
            <p>
              <a
                href="mailto:orhan.kahraman@iu-study.org"
                className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                orhan.kahraman@iu-study.org
              </a>
            </p>
            <p>
              <a
                href="https://orcid.org/0009-0004-6323-3562"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                ORCID: 0009-0004-6323-3562 ↗
              </a>
            </p>
            <p>
              <a
                href="https://doi.org/10.5281/zenodo.25471316"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                Zenodo DOI: 10.5281/zenodo.25471316 ↗
              </a>
              <span className="ml-2 font-mono text-[11px] text-muted">
                (Alle Versionen:{" "}
                <a
                  href="https://doi.org/10.5281/zenodo.25471315"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border underline-offset-2 hover:text-foreground"
                >
                  10.5281/zenodo.25471315
                </a>
                )
              </span>
            </p>
          </div>
          <div className="space-y-2 text-sm text-muted">
            <p className="font-medium text-foreground">Offene Artefakte (MIT-Lizenz)</p>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/WORKING_PAPER.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  Working Paper v1.0 ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/CITATION.cff"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  CITATION.cff (CFF v1.2.0) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/RESEARCH_METHODOLOGY.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  RESEARCH_METHODOLOGY.md ↗
                </a>
              </li>
              <li>
                <Link href="/audit" className="hover:text-foreground hover:underline">
                  Interaktiver Risiko-Klassifikator →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <pre className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-relaxed text-muted">
          {bibtex}
        </pre>
      </section>
    </div>
  );
}
