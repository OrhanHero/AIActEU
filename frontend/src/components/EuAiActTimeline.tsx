export function EuAiActTimeline() {
  const milestones = [
    {
      date: "02. Feb 2025",
      label: "Verbotene KI-Praktiken",
      article: "Art. 5",
      status: "done" as const,
    },
    {
      date: "02. Aug 2025",
      label: "GPAI-Governance & Codes",
      article: "Art. 51–55",
      status: "done" as const,
    },
    {
      date: "02. Aug 2026",
      label: "Transparenzpflichten",
      article: "Art. 50",
      status: "done" as const,
    },
    {
      date: "02. Dez 2026",
      label: "Altsysteme-Übergangsfrist",
      article: "Art. 111",
      status: "done" as const,
    },
    {
      date: "02. Aug 2027",
      label: "Hochrisiko-KI Vollgeltung",
      article: "Anhang III",
      status: "next" as const,
    },
  ];

  return (
    <section
      aria-label="EU AI Act Umsetzungsfahrplan"
      className="mb-14 rounded-sm border border-border bg-surface p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
            Regulatorischer Zeitstrahl · EU 2024/1689
          </span>
          <h2 className="font-serif-heading mt-0.5 text-lg font-bold text-foreground">
            EU AI Act Meilensteine &amp; Fristenstatus
          </h2>
        </div>
        <span className="font-mono text-[11px] text-muted">
          Stichtag-Monitor: <strong className="text-accent">Nächste Frist 02.08.2027</strong>
        </span>
      </div>

      {/* Desktop SVG Progress Track */}
      <div className="hidden sm:block mb-3">
        <svg viewBox="0 0 1000 24" className="w-full h-6 overflow-visible" aria-hidden>
          {/* Base track */}
          <line x1="20" y1="12" x2="980" y2="12" stroke="currentColor" className="text-border" strokeWidth="2" />
          {/* Active completed progress past Dec 2, 2026 (~77%) */}
          <line x1="20" y1="12" x2="770" y2="12" stroke="currentColor" className="text-primary" strokeWidth="2.5" />
          {/* Milestone nodes */}
          {[20, 260, 500, 745, 980].map((cx, i) => {
            const m = milestones[i];
            const fillClass =
              m.status === "done"
                ? "fill-primary stroke-surface"
                : m.status === "next"
                ? "fill-accent stroke-surface"
                : "fill-surface stroke-border";
            return (
              <circle
                key={m.date}
                cx={cx}
                cy={12}
                r={m.status === "next" ? 6 : 5}
                strokeWidth="2"
                className={fillClass}
              />
            );
          })}
        </svg>
      </div>

      {/* Milestone Labels Grid */}
      <div className="grid gap-4 sm:grid-cols-5">
        {milestones.map((m) => (
          <div
            key={m.date}
            className="flex flex-col gap-0.5 border-l-2 border-border pl-3 sm:border-l-0 sm:pl-0"
          >
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span
                className={
                  m.status === "next"
                    ? "font-bold text-accent"
                    : m.status === "done"
                    ? "font-semibold text-primary"
                    : "text-muted"
                }
              >
                {m.date}
              </span>
              <span className="text-muted">{m.article}</span>
            </div>
            <p className="text-xs font-semibold leading-snug text-foreground">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
