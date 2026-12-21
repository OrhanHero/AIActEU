"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";

type StreamId = "all" | "policy" | "technisch" | "business" | "breaking";

const streams: { id: StreamId; label: string; slugs?: string[] }[] = [
  { id: "all", label: "Alle" },
  { id: "policy", label: "Regulierung & Policy", slugs: ["policy", "safety"] },
  { id: "technisch", label: "Modelle & Technik", slugs: ["technisch", "tools", "research", "hardware"] },
  { id: "business", label: "Wirtschaft & KMU", slugs: ["business", "applications"] },
  { id: "breaking", label: "Aktuelle Meldungen", slugs: ["breaking-news"] },
];

export function IntelligenceDashboard({ articles }: { articles: Article[] }) {
  const [activeStream, setActiveStream] = useState<StreamId>("all");

  const sortedArticles = useMemo(
    () => [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [articles]
  );

  const currentStream = streams.find((s) => s.id === activeStream) ?? streams[0];
  const filtered = currentStream.slugs
    ? sortedArticles.filter((a) => currentStream.slugs!.includes(a.categorySlug))
    : sortedArticles;

  const visible = filtered.slice(0, 6);

  return (
    <section id="aktuelles" className="scroll-mt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Aktuelle Beiträge
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Kuratierte Entwicklungen aus Primärquellen, Forschung, KMU-Praxis und europäischer Regulierung.
          </p>
        </div>
        <Link href="/kategorien" className="text-sm font-medium text-foreground hover:text-cyan">
          Alle Themenfelder →
        </Link>
      </div>

      {/* Calm Underline Filter Tabs */}
      <div
        role="tablist"
        aria-label="Beitragsfilter"
        className="mb-10 flex flex-wrap gap-6 border-b border-border"
      >
        {streams.map((stream) => {
          const active = activeStream === stream.id;
          return (
            <button
              key={stream.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveStream(stream.id)}
              className={`-mb-px border-b-2 pb-3 text-sm transition-colors ${
                active
                  ? "border-foreground font-medium text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {stream.label}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-8 text-sm text-muted">Keine aktuellen Beiträge in dieser Rubrik.</p>
      ) : (
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
