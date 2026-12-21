import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-sm border border-border bg-surface transition-colors duration-150 ${className}`}
    >
      {children}
    </div>
  );
}
