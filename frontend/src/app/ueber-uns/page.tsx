import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Mission, Redaktion und Kontakt der AIActEU KI News Plattform.",
};

export default function UeberUnsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-8 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Profil &amp; Mandat
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Über AIActEU
        </h1>
        <p className="text-base leading-relaxed text-muted">
          AIActEU ist eine kuratierte Nachrichten- und Governance-Plattform für den deutschsprachigen
          KI-Sektor – von Grundlagenforschung über Infrastruktur bis hin zur europäischen Regulierung.
        </p>
      </div>

      <section className="mb-8 border-t border-border pt-6">
        <h2 className="font-serif-heading mb-2.5 text-xl font-bold tracking-tight text-foreground">Mission</h2>
        <p className="text-sm leading-relaxed text-muted">
          Wir bündeln verlässliche Primärquellen aus Wissenschaft, Industrie und EU-Institutionen
          an einem Ort – statt Leser zwischen Dutzenden Newslettern und Blogs aufzuteilen. Alle
          Inhalte sind transparent nach dem{" "}
          <Link href="/compliance" className="text-primary hover:underline">
            EU-Verhaltenskodex (Art. 50)
          </Link>{" "}
          gekennzeichnet.
        </p>
      </section>

      <section className="mb-8 border-t border-border pt-6">
        <h2 className="font-serif-heading mb-2.5 text-xl font-bold tracking-tight text-foreground">
          Wissenschaftlicher &amp; Akademischer Kontext
        </h2>
        <p className="text-sm leading-relaxed text-muted">
          AIActEU fungiert zugleich als offenes, anwendungsorientiertes Forschungs- und
          Referenzprojekt an der Schnittstelle von Betriebswirtschaftslehre (Vertiefung
          Steuerberatung, IU Internationale Hochschule), Unternehmensplanung/Controlling,
          digitalen Geschäftsmodellen und der praktischen Evaluierung von EU-AI-Act-Anforderungen
          sowie agentischen LLM-Workflows in KMU und Kanzleien. Methodik und Zitationsmetadaten
          sind öffentlich im{" "}
          <a
            href="https://github.com/OrhanHero/AIActEU"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub-Repository
          </a>{" "}
          sowie über{" "}
          <a
            href="https://orcid.org/0009-0004-6323-3562"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            ORCID (0009-0004-6323-3562)
          </a>
          ,{" "}
          <a
            href="https://www.researchgate.net/profile/Orhan-Kahraman-2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            ResearchGate
          </a>{" "}
          und{" "}
          <a
            href="https://doi.org/10.5281/zenodo.25471316"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Zenodo (DOI: 10.5281/zenodo.25471316)
          </a>{" "}
          dokumentiert.
        </p>
      </section>

      <section className="mb-8 border-t border-border pt-6">
        <h2 className="font-serif-heading mb-2.5 text-xl font-bold tracking-tight text-foreground">Redaktion</h2>
        <p className="text-sm leading-relaxed text-muted">
          Die redaktionelle Gesamtverantwortung liegt bei der Projektleitung. Die automatisierte
          Quellen-Ingestion unterstützt beim Monitoring; Auswahl, Einordnung und Freigabe kritischer
          Themen erfolgen unter menschlicher Aufsicht.
        </p>
      </section>

      <section className="border-t border-border pt-6">
        <h2 className="font-serif-heading mb-2.5 text-xl font-bold tracking-tight text-foreground">Kontakt</h2>
        <p className="text-sm leading-relaxed text-muted">
          Für Presseanfragen, Korrektur-Hinweise oder Feedback:{" "}
          <a href="mailto:info@aiacteu.de" className="font-medium text-primary hover:underline">
            info@aiacteu.de
          </a>
          . Rechtliche Pflichtangaben finden sich im{" "}
          <Link href="/impressum" className="text-primary hover:underline">
            Impressum
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
