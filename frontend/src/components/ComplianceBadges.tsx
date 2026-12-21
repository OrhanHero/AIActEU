import type { Article } from "@/lib/articles";

/**
 * Quellenvertrauen-Kennzeichnung (kein rechtliches Konformitätsurteil).
 * Unterschieden wird zwischen Verifiziert, KI-Analyse und Primärquelle/Feed.
 */
export function ComplianceBadges({ article }: { article: Pick<Article, "aiGenerated" | "humanReviewed"> }) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-wide">
      {article.humanReviewed ? (
        <span
          className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-400"
          title="Redaktionell geprüfte Information – kein rechtliches Konformitätsurteil."
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
          Verifiziert
        </span>
      ) : (
        <span
          className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-1.5 py-0.5 text-muted"
          title="Automatisiert aus Primärquelle erfasst."
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden />
          Primärquelle
        </span>
      )}

      {article.aiGenerated && (
        <span
          className="rounded-sm border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-medium text-primary"
          title="KI-Analyse: KI-gestützte Einordnung unter menschlicher Aufsicht (Art. 50)."
        >
          KI-Analyse
        </span>
      )}
    </div>
  );
}
