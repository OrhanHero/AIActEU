"use client";

import { useState } from "react";
import { providerDomains, benchmarks, getProvidersByDomain } from "@/lib/toolsDirectory";
import { ProviderCard } from "./ProviderCard";
import { BenchmarkCard } from "./BenchmarkCard";
import { TopModelsLeaderboard } from "./TopModelsLeaderboard";

type TabId = "models" | "benchmarks" | "providers";

export function VerzeichnisTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("models");
  const [selectedDomain, setSelectedDomain] = useState<string>(providerDomains[0]?.slug ?? "all");

  const tabs: { id: TabId; label: string; count: string }[] = [
    { id: "models", label: "Modell-Register (Art. 53)", count: "Top 10" },
    { id: "providers", label: "Anbieter-Katalog", count: `${providerDomains.length} Domänen` },
    { id: "benchmarks", label: "Benchmark-Plattformen", count: `${benchmarks.length}` },
  ];

  const visibleDomains =
    selectedDomain === "all"
      ? providerDomains
      : providerDomains.filter((d) => d.slug === selectedDomain);

  return (
    <div>
      {/* Editorial Tab Bar */}
      <div
        role="tablist"
        aria-label="Verzeichnis-Ansichten"
        className="mb-8 flex flex-wrap gap-2 border-b border-border pb-3"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-xs transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background font-semibold"
                  : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <span className={active ? "opacity-80" : "text-muted"}>{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Top 10 Frontier Models */}
      {activeTab === "models" && <TopModelsLeaderboard />}

      {/* Tab 2: Provider Directory with Domain Filter */}
      {activeTab === "providers" && (
        <section>
          <div className="mb-6 flex flex-wrap gap-1.5">
            {providerDomains.map((domain) => {
              const active = selectedDomain === domain.slug;
              return (
                <button
                  key={domain.slug}
                  type="button"
                  onClick={() => setSelectedDomain(domain.slug)}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {domain.title}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedDomain("all")}
              className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selectedDomain === "all"
                  ? "border-primary bg-primary text-primary-foreground font-semibold"
                  : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              Alle Domänen
            </button>
          </div>

          <div className="flex flex-col gap-10">
            {visibleDomains.map((domain) => {
              const domainProviders = getProvidersByDomain(domain.slug);
              return (
                <div key={domain.slug} id={domain.slug}>
                  <div className="mb-4 border-b border-border pb-2">
                    <h2 className="font-serif-heading text-xl font-bold tracking-tight text-foreground">
                      {domain.title}
                    </h2>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{domain.description}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {domainProviders.map((provider) => (
                      <ProviderCard key={provider.name} provider={provider} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab 3: Benchmark Platforms */}
      {activeTab === "benchmarks" && (
        <section>
          <div className="mb-5 border-b border-border pb-3">
            <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
              Top-3-Benchmark-Plattformen
            </h2>
            <p className="mt-1 text-sm text-muted">
              Ausgewählt nach Bekanntheit und Zitierhäufigkeit in der Forschung und Praxis.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benchmarks.map((benchmark) => (
              <BenchmarkCard key={benchmark.name} benchmark={benchmark} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
