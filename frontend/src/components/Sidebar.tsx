import { verifiedSourceCount } from "@/lib/sources";
import lastUpdated from "@/lib/lastUpdated.json";
import Link from "next/link";

function SidebarSection({ title, tag, children }: { title: string; tag?: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-primary pt-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-foreground">
          {title}
        </h2>
        {tag && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan">
            {tag}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

export function Sidebar() {
  const models = [
    { rank: "01", model: "Claude Fable 5.1", provider: "Anthropic", index: 94.2, speed: "88 t/s" },
    { rank: "02", model: "GPT-6 Astra", provider: "OpenAI", index: 93.8, speed: "74 t/s" },
    { rank: "03", model: "Gemini 4 Carbon", provider: "Google", index: 93.1, speed: "112 t/s" },
    { rank: "04", model: "Mistral Large 4", provider: "Open-Weight", index: 88.6, speed: "64 t/s" },
  ];

  return (
    <aside className="flex flex-col gap-9">
      {/* Artificial Analysis v5.0 Leaderboard with Precision Bars */}
      <SidebarSection title="Intelligence Index" tag="v5.0">
        <div className="divide-y divide-border border-y border-border">
          {models.map((item) => (
            <div key={item.model} className="py-2.5 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] tabular-nums text-muted">{item.rank}</span>
                  <div>
                    <div className="font-semibold leading-tight text-foreground">{item.model}</div>
                    <div className="font-mono text-[10px] text-muted">{item.provider}</div>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="font-mono font-bold text-cyan">{item.index.toFixed(1)}</div>
                  <div className="font-mono text-[10px] text-muted">{item.speed}</div>
                </div>
              </div>
              <div className="mt-1.5 h-1 w-full bg-border" aria-hidden>
                <div className="h-full bg-primary" style={{ width: `${item.index}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
          <Link href="/ki-analyse" className="font-semibold text-cyan hover:underline">
            Benchmark-Matrix →
          </Link>
          <a
            href="https://artificialanalysis.ai/de"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-foreground"
          >
            AA.ai ↗
          </a>
        </div>
      </SidebarSection>

      {/* Quellenvertrauen & Prüfmethodik */}
      <SidebarSection title="Quellenvertrauen" tag="Methodik">
        <dl className="divide-y divide-border text-xs">
          <div className="flex items-center justify-between py-2">
            <dt className="text-muted">Quellenabgleich</dt>
            <dd className="font-mono text-foreground">{lastUpdated.formattedDE}</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-muted">Primärquellen</dt>
            <dd className="font-mono font-semibold text-foreground">{verifiedSourceCount} Verifiziert</dd>
          </div>
          <div className="flex items-center justify-between py-2">
            <dt className="text-muted">Prüfstatus</dt>
            <dd className="font-mono text-emerald-700 dark:text-emerald-400">Art. 50 Audit</dd>
          </div>
        </dl>
        <Link
          href="/quellen"
          className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan hover:underline"
        >
          <span>Quellenverzeichnis prüfen →</span>
        </Link>
      </SidebarSection>
    </aside>
  );
}
