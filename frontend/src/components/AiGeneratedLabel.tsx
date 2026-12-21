/**
 * EU-Kennzeichnung für KI-generierte / aggregierte Inhalte gemäß EU AI Act Art. 50 Abs. 2.
 * Dezente, institutionelle Transparenz-Kennzeichnung im redaktionellen Stil.
 */
export function AiGeneratedLabel({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-primary/25 bg-primary/5 px-2 py-0.5 font-mono text-[10px] font-medium text-primary ${className ?? ""}`}
      title="EU AI Act Art. 50 Transparenzpflicht: KI-unterstützte Inhaltsaufbereitung unter redaktioneller Aufsicht"
    >
      <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0" aria-hidden>
        <rect x="2" y="2" width="12" height="12" rx="2.5" />
        <path d="M5 8h6M8 5v6" strokeLinecap="round" />
      </svg>
      <span>AI-ACT ART. 50</span>
    </span>
  );
}
