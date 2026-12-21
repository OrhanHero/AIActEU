import type { Provider } from "@/lib/toolsDirectory";

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <a
      href={provider.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-1.5 rounded-sm border border-border bg-surface p-4 transition-colors hover:border-foreground"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-semibold text-foreground transition-colors group-hover:text-primary">
          {provider.name}
          {provider.warning && (
            <span
              title={provider.warning}
              aria-label={`Sicherheitshinweis: ${provider.warning}`}
              className="inline-flex items-center gap-1 rounded-sm border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent"
            >
              Hinweis
            </span>
          )}
        </span>
        <span className="font-mono text-xs text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden>
          ↗
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{provider.description}</p>
    </a>
  );
}
