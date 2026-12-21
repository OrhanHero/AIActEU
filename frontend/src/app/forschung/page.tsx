import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forschung & Methodik",
  description:
    "Wissenschaftlicher Rahmen, Forschungsfragen (RQ1–RQ3), Evaluierungs-Rubrik und reproduzierbare KMU-/Kanzlei-Szenarien zum EU AI Act (EU 2024/1689).",
};

const rubric = [
  {
    dimension: "Nachvollziehbarkeit & Auditierbarkeit",
    metric: "Schema-Validität & Quellen-Provenance",
    target: "100 % valide JSON-Schemas; 0 unbelegte Aussagen",
  },
  {
    dimension: "Faktische & regulatorische Präzision",
    metric: "Artikel-Zuordnung gegen EUR-Lex",
    target: "≥ 95 % Präzision im Referenz-Testset",
  },
  {
    dimension: "Quellentreue (Citation Fidelity)",
    metric: "Halluzinations- & Fehlzuordnungsrate",
    target: "< 2 % nicht belegte Behauptungen",
  },
  {
    dimension: "Menschliche Aufsicht (Art. 14 / 50)",
    metric: "Kennzeichnung & Eingriffspunkte",
    target: "Strikte Trennung: Primärquelle / Geprüft / KI-Analyse",
  },
  {
    dimension: "Wirtschaftlichkeit für KMU",
    metric: "Kosten pro Aufgabe & Latenz",
    target: "Transparentes Kosten-Qualitäts-Verhältnis",
  },
];

const scenarios = [
  {
    id: "Szenario A",
    title: "Steuerkanzlei Pre-Screening & Mandanten-Briefing",
    articles: "Art. 50 · Transparenz",
    desc: "Aufbereitung regulatorischer Updates in strukturierte Mandanten-Briefings unter strikter Quellentreue ohne erfundene Normzitate.",
  },
  {
    id: "Szenario B",
    title: "KMU-Unternehmensplanung & Controlling-Agent",
    articles: "Art. 9, 11, 13, 14 · Hochrisiko",
    desc: "Mehrstufige Analyse synthetischer Plan-/Ist-Abweichungen mit Protokollierung (Art. 12) und verpflichtender menschlicher Freigabe.",
  },
  {
    id: "Szenario C",
    title: "HR-Vorauswahl & Anhang-III-Klassifikation",
    articles: "Art. 9–15 · Anhang III",
    desc: "Deterministische Risikoeinstufung eines KMU-Bewerbungssystems via aiact.RiskClassifier im Abgleich mit LLM-gestützten Checklisten.",
  },
  {
    id: "Szenario D",
    title: "GPAI-Modellauswahl & AI-SBOM (Art. 53)",
    articles: "Art. 51–55 · GPAI",
    desc: "Gegenüberstellung von Frontier- und Open-Weight-Modellen hinsichtlich Trainingsdaten-Provenance, Lizenzierung und Datensouveränität.",
  },
];

const bibtex = `@software{kahraman2026aiacteu,
  author       = {Kahraman, Orhan},
  title        = {{AIActEU: Applied Research Framework for EU AI Act Compliance, Regulatory Intelligence, and Agentic LLM Evaluation in SMEs and Advisory Practices}},
  year         = {2026},
  version      = {1.0.0},
  url          = {https://github.com/OrhanHero/AIActEU},
  license      = {MIT}
}`;

export default function ForschungPage() {
  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-5 py-14 sm:px-8">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <p className="mb-3 font-mono text-xs text-muted">
          Angewandte Forschung · EU AI Act (EU 2024/1689)
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Forschung &amp; Methodik
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          AIActEU untersucht an der Schnittstelle von Betriebswirtschaftslehre (Steuerberatung,
          Unternehmensplanung &amp; Controlling), digitalen Geschäftsmodellen und KI-Regulierung,
          wie agentische LLM-Workflows in KMU und Kanzleien nachvollziehbar, präzise und
          rechtskonform evaluiert werden können.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/RESEARCH_METHODOLOGY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background transition-opacity hover:opacity-85"
          >
            Methodik auf GitHub ↗
          </a>
          <Link
            href="/audit"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Risiko-Klassifikator →
          </Link>
        </div>
      </header>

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
              text: "Wie lassen sich Pflichten der Verordnung (EU) 2024/1689 (Anhang III, Art. 50, Art. 53, Art. 111) in schlanke, maschinenlesbare Artefakte (CLI, JSON-Berichte, AI-SBOM) für KMU ohne eigene Rechtsabteilung übersetzen?",
            },
            {
              code: "RQ3",
              title: "Methodische LLM- & Prompt-Evaluierung",
              text: "Wie schneiden Zero-Shot-, Schema-gebundene, quellenverankerte und mehrstufige agentische Workflows bei Frontier- vs. Open-Weight-Modellen hinsichtlich Nachvollziehbarkeit, Präzision und Rechtskonformität ab?",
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
        <p className="mt-2 text-sm text-muted">
          Jeder evaluierte Modell- oder Agenten-Lauf wird entlang von fünf operativen Dimensionen bewertet:
        </p>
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

      {/* Referenzszenarien */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Referenzszenarien (KMU &amp; Kanzleien)
        </h2>
        <p className="mt-2 text-sm text-muted">
          Reproduzierbar ausführbar ohne vertrauliche Mandantendaten über das Python-Harness im Repository:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface px-4 py-3 font-mono text-xs text-foreground">
          python -m aiact.cli --run-sme-eval --output sme-eval-report.json
        </pre>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {scenarios.map((s) => (
            <article key={s.id} className="rounded-lg border border-border bg-surface p-5">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                <span className="font-semibold text-foreground">{s.id}</span>
                <span>{s.articles}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.desc}</p>
            </article>
          ))}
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
          </div>
          <div className="space-y-2 text-sm text-muted">
            <p className="font-medium text-foreground">Offene Artefakte (MIT-Lizenz)</p>
            <ul className="space-y-1">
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
                <Link href="/compliance" className="hover:text-foreground hover:underline">
                  Compliance Center (EU 2024/1689) →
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
