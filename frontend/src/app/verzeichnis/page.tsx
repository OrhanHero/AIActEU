import type { Metadata } from "next";
import Link from "next/link";
import { VerzeichnisTabs } from "@/components/VerzeichnisTabs";

export const metadata: Metadata = {
  title: "Top 10 KI-Modelle & Benchmark-Verzeichnis",
  description:
    "Transparenz-Register der Top 10 KI-Frontier-Modelle aus den globalen Benchmarks inklusive Datenstichtag und Herkunft der Trainingsdaten gemäß EU AI Act Art. 53.",
};

export default function VerzeichnisPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-8 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              Register · Art. 53 EU AI Act
            </span>
            <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Anbieter- &amp; Benchmark-Verzeichnis
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-muted">
              Führende Frontier-Modelle inklusive Datenstichtag und Trainingsdaten-Aufschlüsselung
              sowie das kuratierte Anbieter- und Benchmark-Register.
            </p>
          </div>
          <Link
            href="/ki-analyse"
            className="shrink-0 rounded-sm border border-border bg-surface px-4 py-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:text-primary"
          >
            KI-Analyse Matrix →
          </Link>
        </div>
      </div>

      <VerzeichnisTabs />
    </div>
  );
}
