import Link from "next/link";
import { articles, getBreakingArticles, getLatestArticles } from "@/lib/articles";
import { verifiedSourceCount } from "@/lib/sources";
import lastUpdated from "@/lib/lastUpdated.json";
import { EuAiActTimeline } from "@/components/EuAiActTimeline";
import { IntelligenceDashboard } from "@/components/IntelligenceDashboard";

export default function Home() {
  const breaking = getBreakingArticles();
  const latest = getLatestArticles(12);
  const leadArticle = breaking[0] || latest[0];
  const dashboardArticles = articles.filter((a) => a.slug !== leadArticle?.slug);

  const quickTools = [
    {
      href: "/compliance",
      eyebrow: "EU 2024/1689",
      title: "Compliance Center",
      desc: "Pflichten-Matrix nach Anbieter- und Betreiberrolle, Fristen und Originaltexte.",
    },
    {
      href: "/verzeichnis",
      eyebrow: "Art. 53 Register",
      title: "Modell- & Anbieter-Register",
      desc: "Top 10 Frontier-Modelle mit Datenstichtag, Lizenzen und Trainingsdaten-Übersicht.",
    },
    {
      href: "/ki-analyse",
      eyebrow: "Evaluation",
      title: "Benchmarks & KI-Analyse",
      desc: "Unabhängige Leistungs-, Latenz- und Kostenvergleiche auf Basis von Artificial Analysis.",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
      {/* 1. Calm, Spacious Editorial Hero (OpenAI / Anthropic Aesthetic) */}
      <section className="py-16 sm:py-24">
        <p className="mb-5 text-xs font-medium text-muted">
          Ausgabe vom 21. Dezember 2026 · {verifiedSourceCount} verifizierte Primärquellen · Stand {lastUpdated.formattedDE}
        </p>

        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[56px]">
          Europäische KI-Regulierung und Forschung verständlich eingeordnet.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Unabhängige Analysen zum EU AI Act (EU 2024/1689), Entwicklungen aus Forschung und
          Industrie sowie offene Compliance-Werkzeuge für KMU und Kanzleien.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/compliance"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            <span>Compliance Center öffnen</span>
            <span aria-hidden>→</span>
          </Link>
          <a
            href="#aktuelles"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            <span>Aktuelle Beiträge</span>
          </a>
        </div>
      </section>

      {/* 2. Focused Lead Story (Zero Card Soup, Generous Whitespace) */}
      {leadArticle && (
        <section className="border-t border-border py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-2.5 text-xs text-muted">
                <span className="font-medium text-foreground">Leitartikel der Woche</span>
                <span aria-hidden>·</span>
                <time dateTime={leadArticle.publishedAt}>21. Dezember 2026</time>
              </div>

              <h2 className="text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl">
                <a
                  href={leadArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cyan"
                >
                  {leadArticle.title}
                </a>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-muted">{leadArticle.summary}</p>

              <div className="mt-6 flex items-center gap-5 text-sm">
                <a
                  href={leadArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  Originalquelle lesen ↗
                </a>
                <span className="text-xs text-muted">
                  Redaktionell geprüft · {leadArticle.sourceName}
                </span>
              </div>
            </div>

            {/* 3 Clean Further Reading Links */}
            {leadArticle.relatedLinks && leadArticle.relatedLinks.length > 0 && (
              <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
                <h3 className="mb-4 text-xs font-medium uppercase tracking-wider text-muted">
                  Weiterführende Primärquellen
                </h3>
                <ul className="divide-y divide-border">
                  {leadArticle.relatedLinks.slice(0, 3).map((link) => (
                    <li key={link.url} className="py-3.5 first:pt-0 last:pb-0">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <span className="text-xs text-muted">{link.sourceName} ↗</span>
                        <p className="mt-0.5 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-cyan">
                          {link.label}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Calm Tabbed Articles Grid (No Sidebar Clutter) */}
      <div className="border-t border-border py-14 sm:py-16">
        <IntelligenceDashboard articles={dashboardArticles} />
      </div>

      {/* 4. Three Calm Platform Entry Cards */}
      <section className="border-t border-border py-14 sm:py-16" aria-label="Werkzeuge und Register">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Compliance &amp; Research Werkzeuge
            </h2>
            <p className="mt-1 text-sm text-muted">
              Strukturierte Übersichten und Evaluierungs-Frameworks für Entwickler, KMU und Kanzleien.
            </p>
          </div>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/RESEARCH_METHODOLOGY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-foreground hover:text-cyan"
          >
            Research Methodology (GitHub) ↗
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {quickTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-colors hover:border-foreground/30 hover:bg-surface-hover/50"
            >
              <div>
                <span className="font-mono text-[11px] text-muted">{tool.eyebrow}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground group-hover:text-cyan">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tool.desc}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                <span>Öffnen</span>
                <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Quiet Regulatory Timeline */}
      <EuAiActTimeline />
    </div>
  );
}
