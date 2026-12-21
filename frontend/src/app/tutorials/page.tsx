import type { Metadata } from "next";
import Link from "next/link";
import { tutorials } from "@/lib/tutorials";
import { TutorialCard } from "@/components/TutorialCard";

export const metadata: Metadata = {
  title: "Tutorials",
  description: "Schritt-für-Schritt-Anleitungen für lokale KI: Ollama, RAG, Bildgenerierung und mehr.",
};

export default function TutorialsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-10 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Praxis &amp; Lokale Souveränität
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Technische Tutorials
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Praxisleitfäden für den lokalen Betrieb von KI-Modellen – vom ersten Ollama-Setup bis zu
          privater Dokumentensuche ohne Cloud-Abhängigkeit. Redaktionell verfasst (siehe{" "}
          <Link href="/compliance" className="text-primary hover:underline">
            Compliance-Statut
          </Link>
          ).
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((tutorial) => (
          <TutorialCard key={tutorial.slug} tutorial={tutorial} />
        ))}
      </div>
    </div>
  );
}
