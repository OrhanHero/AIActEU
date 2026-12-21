"use client";

import { useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";

type StreamId = "all" | "policy" | "models" | "safety" | "research";

const streams: { id: StreamId; label: string; slugs?: string[] }[] = [
  { id: "all", label: "Alle Briefings" },
  { id: "policy", label: "Regulierung & EU", slugs: ["policy", "breaking-news"] },
  { id: "models", label: "Neue KI-Modelle", slugs: ["models", "multimodal", "coding"] },
  { id: "safety", label: "Safety & Governance", slugs: ["safety", "security"] },
  { id: "research", label: "Forschung & Hardware", slugs: ["research", "hardware", "open-source"] },
];

export function IntelligenceDashboard({ articles }: { articles: Article[] }) {
  const [activeStream, setActiveStream] = useState<StreamId>("all");

  const currentStream = streams.find((s) => s.id === activeStream) ?? streams[0];
  const filtered = currentStream.slugs
    ? articles.filter((a) => currentStream.slugs!.includes(a.categorySlug))
    : articles;

  const visible = filtered.slice(0, 4);

  return (
    <section id="intelligence-dashboard" className="scroll-mt-20">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cyan">
            Intelligence-Dashboard
          </span>
          <h2 className="font-serif-heading mt-0.5 text-2xl font-bold tracking-tight text-foreground">
            Aktuelle Entwicklungen nach Sektor
          </h2>
        </div>
        <Link href="/kategorien" className="font-mono text-xs font-semibold text-primary hover:underline">
          Alle 12 Themenfelder →
        </Link>
      </div>

      {/* Filter Tabs */}
      <div role="tablist" aria-label="Intelligence-Sektoren" className="mb-6 flex flex-wrap gap-2">
        {streams.map((stream) => {
          const active = activeStream === stream.id;
          return (
            <button
              key={stream.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveStream(stream.id)}
              className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-cyan bg-cyan/10 font-semibold text-cyan"
                  : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {stream.label}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-sm border border-border bg-surface p-6 text-sm text-muted">
          Keine aktuellen Meldungen in diesem Sektor.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visible.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
