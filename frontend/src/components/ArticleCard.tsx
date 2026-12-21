import { getCategoryForArticle, type Article } from "@/lib/articles";
import { ComplianceBadges } from "./ComplianceBadges";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }).format(
    new Date(iso)
  );
}

function getRelevantArticleRef(categorySlug: string): string | null {
  if (categorySlug === "policy") return "Art. 50 / 51–55";
  if (categorySlug === "safety" || categorySlug === "security") return "Art. 15 / 55";
  if (categorySlug === "models") return "Art. 53";
  return null;
}

export function ArticleCard({ article }: { article: Article }) {
  const category = getCategoryForArticle(article);
  const articleRef = getRelevantArticleRef(article.categorySlug);

  return (
    <article className="group flex flex-col justify-between rounded-sm border border-border bg-surface p-5 transition-colors hover:border-cyan/60">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="font-semibold uppercase tracking-wider text-cyan">
              {category ? category.title : "Briefing"}
            </span>
            {articleRef && (
              <span className="rounded-sm border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted">
                {articleRef}
              </span>
            )}
          </div>
          <time dateTime={article.publishedAt} className="tabular-nums text-muted">
            {formatDate(article.publishedAt)}
          </time>
        </div>

        <h3 className="font-serif-heading text-[18px] font-bold leading-snug text-foreground transition-colors group-hover:text-cyan">
          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>

        <p className="text-[13.5px] leading-relaxed text-muted line-clamp-3">{article.summary}</p>

        {article.editorsNote && (
          <p className="mt-1 border-l-2 border-accent pl-2.5 text-xs leading-relaxed text-foreground/90">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              Relevanz:{" "}
            </span>
            {article.editorsNote}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px]">
        <ComplianceBadges article={article} />
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono font-medium text-muted transition-colors hover:text-cyan"
        >
          <span>{article.sourceName}</span>
          <span aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}
