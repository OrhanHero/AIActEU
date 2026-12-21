export function EuAiActTimeline() {
  const milestones = [
    { date: "Feb 2025", label: "Verbotene KI-Praktiken", article: "Art. 5", status: "done" as const },
    { date: "Aug 2025", label: "GPAI-Governance", article: "Art. 51–55", status: "done" as const },
    { date: "Aug 2026", label: "Transparenzpflichten", article: "Art. 50", status: "done" as const },
    { date: "Dez 2026", label: "Altsysteme-Übergangsfrist", article: "Art. 111", status: "done" as const },
    { date: "Aug 2027", label: "Hochrisiko-KI Vollgeltung", article: "Anhang III", status: "next" as const },
  ];

  return (
    <section aria-label="EU AI Act Umsetzungsfahrplan" className="border-t border-border py-14">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            EU AI Act Zeitstrahl
          </h2>
          <p className="mt-1 text-sm text-muted">
            Gesetzliche Fristen der Verordnung (EU) 2024/1689 im Überblick.
          </p>
        </div>
        <span className="text-xs font-medium text-accent">
          Nächste Hauptfrist: 02. August 2027 (Anhang III)
        </span>
      </div>

      <div className="hidden sm:block mb-5">
        <svg viewBox="0 0 1000 20" className="h-5 w-full overflow-visible" aria-hidden>
          <line x1="16" y1="10" x2="984" y2="10" stroke="currentColor" className="text-border" strokeWidth="1.5" />
          <line x1="16" y1="10" x2="770" y2="10" stroke="currentColor" className="text-foreground" strokeWidth="2" />
          {[16, 258, 500, 742, 984].map((cx, i) => {
            const m = milestones[i];
            const fillClass =
              m.status === "done"
                ? "fill-foreground stroke-background"
                : "fill-accent stroke-background";
            return <circle key={m.date} cx={cx} cy={10} r={m.status === "next" ? 5.5 : 4.5} strokeWidth="2" className={fillClass} />;
          })}
        </svg>
      </div>

      <div className="grid gap-6 sm:grid-cols-5">
        {milestones.map((m) => (
          <div key={m.date} className="flex flex-col gap-1">
            <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className={m.status === "next" ? "font-semibold text-accent" : "text-foreground"}>
                {m.date}
              </span>
              <span>· {m.article}</span>
            </div>
            <p className="text-sm font-medium text-foreground">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
