"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { articles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { SearchBox } from "@/components/SearchBox";

function search(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const results = search(q);

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-8 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Volltextsuche · {articles.length} Meldungen
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Archiv durchsuchen
        </h1>
        <div className="mt-4 max-w-md">
          <SearchBox />
        </div>
        <p className="mt-4 font-mono text-xs text-muted">
          {q ? (
            <>
              <strong className="text-foreground">{results.length}</strong> Treffer für &bdquo;{q}&ldquo;
            </>
          ) : (
            "Suchbegriff eingeben, z. B. EU AI Act, Anthropic, Nvidia oder Agentic AI."
          )}
        </p>
      </div>

      {q && results.length === 0 && (
        <p className="text-sm text-muted">
          Keine Treffer gefunden. Versuche einen anderen Begriff oder stöbere in den{" "}
          <Link href="/kategorien" className="text-primary hover:underline">
            Kategorien
          </Link>
          .
        </p>
      )}

      <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {results.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
