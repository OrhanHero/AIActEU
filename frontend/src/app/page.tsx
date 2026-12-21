import Link from "next/link";
import { articles, getBreakingArticles, getLatestArticles, type RelatedLinkGroup } from "@/lib/articles";
import { verifiedSourceCount } from "@/lib/sources";
import lastUpdated from "@/lib/lastUpdated.json";
import { Sidebar } from "@/components/Sidebar";
import { ComplianceBadges } from "@/components/ComplianceBadges";
import { EuAiActTimeline } from "@/components/EuAiActTimeline";
import { IntelligenceDashboard } from "@/components/IntelligenceDashboard";

const relatedLinkGroupOrder: RelatedLinkGroup[] = ["berichterstattung", "community", "hintergrund"];

const relatedLinkGroupLabels: Record<RelatedLinkGroup, string> = {
  berichterstattung: "Primärquellen",
  community: "Forschung & Security",
  hintergrund: "Governance & Politik",
};

export default function Home() {
  const breaking = getBreakingArticles();
  const latest = getLatestArticles(12);
  const leadArticle = breaking[0] || latest[0];
  const dashboardArticles = articles.filter((a) => a.slug !== leadArticle?.slug);

  const pillars = [
    {
      href: "/compliance",
      tag: "EU 2024/1689",
      title: "EU AI Act",
      desc: "Gesetze, Pflichten, Fristen",
    },
    {
      href: "/ki-analyse",
      tag: "Benchmarks",
      title: "AI Research",
      desc: "Modelle und Benchmarks",
    },
    {
      href: "/audit",
      tag: "Self-Audit",
      title: "Governance",
      desc: "Safety und Transparenz",
    },
    {
      href: "/kategorien",
      tag: "12 Sparten",
      title: "AI News",
      desc: "Europa und die Welt",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero: European AI Intelligence + EU AI Act Monitor */}
      <section className="mb-10 grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
            <span className="font-bold uppercase tracking-[0.16em] text-cyan">
              European AI Governance · Intelligence
            </span>
            <span className="text-border">/</span>
            <span className="text-muted">Ausgabe: 14. Dezember 2026</span>
          </div>

          <h1 className="font-serif-heading text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Understand AI. Navigate Europe. Stay Ahead.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Die zentrale Informationsplattform für künstliche Intelligenz, europäische Regulierung
            und technologische Entwicklungen.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/compliance"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 font-mono text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <span>Compliance entdecken</span>
              <span aria-hidden>→</span>
            </Link>
            <a
              href="#intelligence-dashboard"
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-5 py-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              <span>News &amp; Research</span>
            </a>
          </div>
        </div>

        {/* EU AI ACT MONITOR */}
        <aside
          aria-label="EU AI Act Monitor"
          className="rounded-sm border border-border bg-surface p-5 lg:col-span-5"
        >
          <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-foreground">
                EU AI Act Monitor
              </span>
            </div>
            <span className="rounded-sm border border-cyan/30 bg-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan">
              Live-Daten
            </span>
          </div>

          <dl className="divide-y divide-border text-xs">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Nächste Frist</dt>
              <dd className="font-mono font-semibold text-accent">02.08.2027 · Anhang III</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Letzter Quellenabgleich</dt>
              <dd className="font-mono text-foreground">{lastUpdated.formattedDE}</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Verifizierte Primärquellen</dt>
              <dd className="font-mono font-semibold text-foreground">{verifiedSourceCount} Feeds</dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Prüfmethodik</dt>
              <dd className="font-mono text-emerald-700 dark:text-emerald-400">Art. 50 Redaktions-Audit</dd>
            </div>
          </dl>

          <p className="mt-3 border-t border-border pt-3 font-mono text-[10px] leading-relaxed text-muted">
            Hinweis: Illustrative Übersicht, keine rechtliche Konformitätsbewertung.
          </p>
        </aside>
      </section>

      {/* 4-Pillar Domain Strip */}
      <section className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Plattformbereiche">
        {pillars.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group flex flex-col justify-between rounded-sm border border-border bg-surface p-4 transition-colors hover:border-cyan/60"
          >
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold uppercase tracking-wider text-cyan">{p.tag}</span>
              <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-cyan">
                →
              </span>
            </div>
            <div className="mt-2">
              <h2 className="font-serif-heading text-base font-bold text-foreground group-hover:text-cyan">
                {p.title}
              </h2>
              <p className="mt-0.5 text-xs text-muted">{p.desc}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Editorial Lead Story + Wire (Asymmetric 8 / 4) */}
      <section className="mb-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <article className="editorial-rule pt-5 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
                Leitartikel der Woche
              </span>
              <time dateTime={leadArticle?.publishedAt} className="font-mono text-xs tabular-nums text-muted">
                {leadArticle
                  ? new Date(leadArticle.publishedAt).toLocaleDateString("de-DE", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })
                  : "30. November 2026"}
              </time>
            </div>

            <h2 className="font-serif-heading text-2xl font-bold leading-[1.15] text-foreground sm:text-3xl lg:text-[34px]">
              <a
                href={leadArticle?.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-cyan"
              >
                {leadArticle?.title}
              </a>
            </h2>

            <p className="mt-4 text-sm leading-[1.7] text-muted line-clamp-4 sm:text-base">
              {leadArticle?.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3 text-xs">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="text-muted">Primärquelle:</span>
                <span className="font-medium text-foreground">{leadArticle?.sourceName}</span>
              </div>
              {leadArticle && <ComplianceBadges article={leadArticle} />}
            </div>

            {leadArticle?.relatedLinks && leadArticle.relatedLinks.length > 0 && (
              <div className="mt-5 grid gap-6 border-b border-border pb-5 sm:grid-cols-3">
                {relatedLinkGroupOrder.map((group) => {
                  const links = leadArticle.relatedLinks!.filter((l) => l.group === group).slice(0, 2);
                  if (links.length === 0) return null;
                  return (
                    <div key={group} className="flex flex-col gap-2">
                      <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                        {relatedLinkGroupLabels[group]}
                      </h3>
                      <ul className="space-y-2">
                        {links.map((link) => (
                          <li key={link.url} className="text-xs">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex flex-col gap-0.5 text-foreground transition-colors hover:text-cyan"
                            >
                              <span className="font-mono text-[10px] text-muted group-hover:text-cyan">
                                {link.sourceName} ↗
                              </span>
                              <span className="leading-snug line-clamp-2">{link.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={leadArticle?.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <span>Originalquelle lesen</span>
                <span aria-hidden>↗</span>
              </a>
              <span className="font-mono text-[11px] text-muted">
                REF #{leadArticle?.slug.slice(0, 12).toUpperCase()}
              </span>
            </div>
          </article>

          {/* Right Column: Wire */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <section className="editorial-rule pt-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-foreground">
                  Eilmeldungen &amp; Wire
                </h2>
                <span className="font-mono text-[11px] text-muted">{breaking.length} Dossiers</span>
              </div>

              <div className="divide-y divide-border border-b border-border">
                {breaking.slice(1, 4).map((article, idx) => (
                  <article key={article.slug} className="group py-4 first:pt-2">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-muted">
                      <span className="font-bold text-cyan">
                        0{idx + 1} · {article.sourceName}
                      </span>
                      <time className="tabular-nums">
                        {new Date(article.publishedAt).toLocaleDateString("de-DE")}
                      </time>
                    </div>
                    <h3 className="font-serif-heading text-[15px] font-bold leading-snug text-foreground transition-colors group-hover:text-cyan">
                      <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {article.title}
                      </a>
                    </h3>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Interactive Intelligence Dashboard + Sidebar */}
      <div className="mb-14 grid gap-12 lg:grid-cols-[1fr_310px]">
        <IntelligenceDashboard articles={dashboardArticles} />
        <Sidebar />
      </div>

      {/* Regulatory Timeline */}
      <EuAiActTimeline />
    </div>
  );
}
