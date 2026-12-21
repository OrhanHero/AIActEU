import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { categoryProviderDomains } from "@/lib/toolsDirectory";
import { CategoryArticleFilter } from "@/components/CategoryArticleFilter";
import { CategoryProviders } from "@/components/CategoryProviders";
import { CategoryIcon } from "@/components/CategoryIcon";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryArticles = getArticlesByCategory(slug);

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/kategorien" className="font-mono text-xs text-primary hover:underline">
        ← Alle Kategorien
      </Link>

      <div className="editorial-rule mt-4 mb-8 pt-4">
        <div className="flex items-start gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-primary">
            <CategoryIcon slug={category.slug} className="h-5 w-5" />
          </span>
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
              Ressort
            </span>
            <h1 className="font-serif-heading mt-0.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {category.title}
            </h1>
            <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-muted">{category.description}</p>
          </div>
        </div>
      </div>

      <CategoryArticleFilter articles={categoryArticles} />

      <CategoryProviders domainSlugs={categoryProviderDomains[slug] ?? []} />
    </div>
  );
}
