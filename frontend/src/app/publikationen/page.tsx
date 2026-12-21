import type { Metadata } from "next";
import { publicationTopics, getPublicationsByTopic } from "@/lib/publications";
import { PublicationCard } from "@/components/PublicationCard";

export const metadata: Metadata = {
  title: "Publikationen",
  description:
    "Kuratierte Forschungsberichte und Papers zu KI: Umwelt-/Ressourcenfußabdruck sowie allgemeinere Einordnungen zu Fähigkeiten, Verbreitung und Sicherheit von KI.",
};

export default function PublikationenPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="editorial-rule mb-10 pt-4">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Forschung &amp; Nachschlagewerk
        </span>
        <h1 className="font-serif-heading mt-2 mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Publikationen
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Ausgewählte Forschungsberichte und Papers mit Fokus auf Ressourcenfußabdruck,
          Fähigkeiten, Verbreitung und Sicherheit von KI. Jede Karte verlinkt direkt zur
          Originalpublikation.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {publicationTopics.map((topic, idx) => {
          const topicPublications = getPublicationsByTopic(topic.slug);
          if (topicPublications.length === 0) return null;
          return (
            <section key={topic.slug} className="border-t border-border pt-6">
              <div className="mb-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                  Sektion 0{idx + 1}
                </span>
                <h2 className="font-serif-heading mt-1 text-2xl font-bold tracking-tight text-foreground">
                  {topic.title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{topic.description}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {topicPublications.map((publication) => (
                  <PublicationCard key={publication.url} publication={publication} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
