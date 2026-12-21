import type { Metadata } from "next";
import { categories } from "@/lib/categories";
import { CategoryCard } from "@/components/CategoryCard";

export const metadata: Metadata = {
  title: "Kategorien",
  description: `Alle ${categories.length} Hauptkategorien der AIActEU KI News Plattform im Überblick.`,
};

export default function KategorienPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-8 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Ressorts · {categories.length} Sparten
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Themenfelder &amp; Kategorien
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          {categories.length} kuratierte Sparten decken das KI-Ökosystem von Grundlagenforschung über
          Infrastruktur bis hin zur europäischen Regulierung ab.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
