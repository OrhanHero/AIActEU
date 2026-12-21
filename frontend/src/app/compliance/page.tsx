import type { Metadata } from "next";
import { ComplianceCenter } from "@/components/ComplianceCenter";

export const metadata: Metadata = {
  title: "EU AI Act Compliance Center",
  description:
    "Interaktives Compliance Center für den EU AI Act (Verordnung (EU) 2024/1689): Artikel, Anbieter- und Betreiberpflichten, Fristen und Dokumentationsanforderungen.",
};

export default function CompliancePage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-8 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cyan">
          Compliance Center · Verordnung (EU) 2024/1689
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          EU AI Act Compliance &amp; Pflichten-Matrix
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          Strukturierte Übersicht zu Pflichten nach Anbieter- und Betreiberrolle, Risikoklassen,
          gesetzlichen Fristen und Dokumentationsanforderungen. Alle Verweise führen direkt zu den
          offiziellen EU-Rechtstexten.
        </p>
      </div>

      <ComplianceCenter />

      {/* Quellenintegrität & Redaktionelle Kennzeichnung */}
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="font-serif-heading mb-3 text-xl font-bold text-foreground">
          Quellenvertrauen &amp; Redaktionelle Kennzeichnung
        </h2>
        <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted">
          AIActEU trennt strikt zwischen Quellenherkunft, redaktioneller Prüfung und rechtlicher
          Bewertung. Ein Quellenstatus stellt ausdrücklich keine rechtliche Konformitätsbestätigung dar.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Primärquelle", desc: "Direkte Erfassung aus offiziellen EU-Veröffentlichungen oder Hersteller-Feeds." },
            { label: "Verifiziert", desc: "Redaktionell gegengelesene und mit Originalquellen belegte Meldung." },
            { label: "KI-Analyse", desc: "KI-gestützte Strukturierung oder Zusammenfassung unter menschlicher Aufsicht (Art. 50)." },
            { label: "Meinung / Einordnung", desc: "Klar als redaktioneller Kommentar oder Einordnung markiert." },
          ].map((item) => (
            <div key={item.label} className="rounded-sm border border-border bg-surface p-4">
              <div className="font-mono text-xs font-bold text-cyan">{item.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
