import { getCategoryForArticle, type Article } from "@/lib/articles";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "short", year: "numeric" }).format(
    new Date(iso)
  );
}

export function ArticleCard({ article }: { article: Article }) {
  const category = getCategoryForArticle(article);

  return (
    <article className="group flex flex-col justify-between border-t border-border pt-5">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="truncate font-medium text-foreground">
            {category ? category.title : "Analyse"}
          </span>
          <span aria-hidden>·</span>
          <time dateTime={article.publishedAt} className="shrink-0 tabular-nums">
            {formatDate(article.publishedAt)}
          </time>
        </div>

        <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-cyan line-clamp-3">
          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>

        <p className="text-sm leading-relaxed text-muted line-clamp-2">{article.summary}</p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted">
        <span className="shrink-0">{article.humanReviewed ? "Geprüft" : "Primärquelle"}</span>
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-0 items-center gap-1 font-medium text-foreground transition-colors hover:text-cyan"
        >
          <span className="truncate">{article.sourceName}</span>
          <span className="shrink-0" aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}
