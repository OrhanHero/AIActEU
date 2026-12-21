"use client";

import { useState } from "react";
import Link from "next/link";

type RoleFilter = "all" | "provider" | "deployer";

interface ComplianceRule {
  article: string;
  title: string;
  role: "provider" | "deployer" | "both";
  deadline: string;
  obligation: string;
  documentation: string;
  officialUrl: string;
}

const rules: ComplianceRule[] = [
  {
    article: "Art. 5",
    title: "Verbotene KI-Praktiken",
    role: "both",
    deadline: "Seit 02.02.2025 in Kraft",
    obligation:
      "Untersagt u. a. Social Scoring, unterschwellige Manipulation sowie ungezieltes Scraping biometrischer Daten.",
    documentation: "Ausschlussprüfung vor Projektstart und schriftliche Freigabedokumentation.",
    officialUrl: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689",
  },
  {
    article: "Art. 6(3)–(4) & 49(2)",
    title: "Ausnahmeprüfung für schmale Anhang-III-Hilfsaufgaben",
    role: "provider",
    deadline: "Vollgeltung ab 02.08.2027",
    obligation:
      "Systeme in Anhang-III-Bereichen gelten nicht als Hochrisiko, sofern sie ausschließlich eng begrenzte Verfahrens- oder Vorbereitungsaufgaben ohne wesentlichen Einfluss auf die Entscheidung erfüllen.",
    documentation: "Schriftliche Begründung der Ausnahme (Art. 6(4)) sowie Registrierung in der EU-Datenbank (Art. 49(2)).",
    officialUrl: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689",
  },
  {
    article: "Art. 9–15",
    title: "Hochrisiko-KI-Systeme (Anhang III)",
    role: "provider",
    deadline: "Vollgeltung ab 02.08.2027",
    obligation:
      "Risikomanagementsystem, repräsentative Daten-Governance, automatische Protokollierung (Art. 12) und menschliche Aufsicht (Art. 14).",
    documentation: "Technische Dokumentation nach Anhang IV, EU-Konformitätserklärung und CE-Kennzeichnung.",
    officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
  },
  {
    article: "Art. 26–27",
    title: "Betreiberpflichten & Grundrechte-Folgenabschätzung",
    role: "deployer",
    deadline: "Vollgeltung ab 02.08.2027",
    obligation:
      "Einsatz gemäß Gebrauchsanweisung, menschliche Aufsicht im Betrieb, Log-Aufbewahrung sowie FRIA bei öffentlichen Stellen/Finanzsektor.",
    documentation: "Betriebsprotokolle, Aufsichtszuständigkeit und Grundrechte-Folgenabschätzung (FRIA).",
    officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
  },
  {
    article: "Art. 50",
    title: "Transparenz- & Kennzeichnungspflichten",
    role: "both",
    deadline: "Seit 02.08.2026 in Kraft",
    obligation:
      "Offenlegung bei direkter KI-Interaktion sowie maschinenlesbare Kennzeichnung synthetischer Audio-, Bild-, Video- und Textinhalte.",
    documentation: "Metadaten-Wasserzeichen (z. B. C2PA) und sichtbare Nutzerhinweise.",
    officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content",
  },
  {
    article: "Art. 51–55",
    title: "Modelle mit allgemeinem Verwendungszweck (GPAI)",
    role: "provider",
    deadline: "Seit 02.08.2025 in Kraft",
    obligation:
      "Trainingsdaten-Zusammenfassung (Art. 53), Urheberrechts-Policy sowie Systemrisiko-Evaluierung & Red-Teaming ab 10^25 FLOPs.",
    documentation: "Model Card, Trainingsdaten-Übersicht und Sicherheits-Evaluierungsberichte.",
    officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/ai-office",
  },
  {
    article: "Art. 111",
    title: "Übergangsfristen für Altsysteme",
    role: "both",
    deadline: "Seit 02.12.2026 in Kraft",
    obligation:
      "Bestands-Systeme, die vor August 2026 in Verkehr gebracht wurden, müssen Übergangsanforderungen bei wesentlichen Änderungen erfüllen.",
    documentation: "Änderungs-Audit und Bestandsregister der eingesetzten KI-Komponenten.",
    officialUrl: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689",
  },
];

export function ComplianceCenter() {
  const [role, setRole] = useState<RoleFilter>("all");

  const filtered = rules.filter((r) => {
    if (role === "all") return true;
    return r.role === role || r.role === "both";
  });

  return (
    <div className="space-y-8">
      {/* Role Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div role="tablist" aria-label="Rolle im EU AI Act" className="flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "Alle Pflichten" },
            { id: "provider" as const, label: "Anbieter (Provider)" },
            { id: "deployer" as const, label: "Betreiber (Deployer)" },
          ].map((tab) => {
            const active = role === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setRole(tab.id)}
                className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-cyan bg-cyan/10 font-semibold text-cyan"
                    : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          href="/audit"
          className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <span>KMU-Selbstcheck &amp; AI-SBOM starten →</span>
        </Link>
      </div>

      {/* Rules Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((rule) => (
          <article
            key={rule.article}
            className="flex flex-col justify-between rounded-sm border border-border bg-surface p-5"
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="rounded-sm border border-primary/30 bg-primary/10 px-2 py-0.5 font-bold text-primary">
                  {rule.article}
                </span>
                <span className="text-accent">{rule.deadline}</span>
              </div>
              <h2 className="font-serif-heading text-lg font-bold text-foreground">{rule.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">{rule.obligation}</p>
              <p className="mt-3 border-l-2 border-cyan pl-2.5 text-xs leading-relaxed text-foreground/90">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan">
                  Dokumentation:{" "}
                </span>
                {rule.documentation}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px]">
              <span className="text-muted">
                Rolle: {rule.role === "both" ? "Anbieter & Betreiber" : rule.role === "provider" ? "Anbieter" : "Betreiber"}
              </span>
              <a
                href={rule.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan hover:underline"
              >
                Originaltext ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
