import Link from "next/link";
import type { Category } from "@/lib/categories";
import { CategoryIcon } from "./CategoryIcon";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/kategorien/${category.slug}`}
      className="group flex flex-col gap-3 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-foreground"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-background text-primary">
          <CategoryIcon slug={category.slug} className="h-4 w-4" />
        </span>
        <span className="font-mono text-[11px] font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Öffnen →
        </span>
      </div>
      <h3 className="font-serif-heading text-lg font-bold text-foreground transition-colors group-hover:text-primary">
        {category.title}
      </h3>
      <p className="text-xs leading-relaxed text-muted line-clamp-2">{category.description}</p>
    </Link>
  );
}
