import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tutorials, getTutorial } from "@/lib/tutorials";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tutorials.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

async function loadContent(slug: string) {
  try {
    return (await import(`@/content/tutorials/${slug}.mdx`)) as {
      default: ComponentType;
      metadata?: { title?: string; description?: string };
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mod = await loadContent(slug);
  if (!mod?.metadata) return {};
  return { title: mod.metadata.title, description: mod.metadata.description };
}

export default async function TutorialPage({ params }: Props) {
  const { slug } = await params;
  const tutorial = getTutorial(slug);
  const mod = await loadContent(slug);

  if (!tutorial || !mod) {
    notFound();
  }

  const Content = mod.default;

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/tutorials" className="font-mono text-xs text-primary hover:underline">
        ← Alle Tutorials
      </Link>

      <div className="editorial-rule mt-4 mb-8 pt-4">
        <div className="mb-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
          <span className="rounded-sm border border-primary/30 bg-primary/5 px-2 py-0.5 font-semibold text-primary">
            {tutorial.level}
          </span>
          {tutorial.tags.map((tag) => (
            <span key={tag} className="rounded-sm border border-border bg-surface px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-serif-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {tutorial.title}
        </h1>
      </div>

      <article>
        <Content />
      </article>
    </div>
  );
}
