"use client";

import { useLanguage } from "@/context/LanguageContext";
import lastUpdatedData from "@/lib/lastUpdated.json";

export function LiveIndicator({ className = "" }: { className?: string }) {
  const { lang } = useLanguage();

  const formattedTime = lang === "en" ? lastUpdatedData.formattedEN : lastUpdatedData.formattedDE;
  const labelText =
    lang === "en"
      ? `Stand: ${formattedTime}`
      : `Stand: ${formattedTime}`;

  return (
    <span
      title={lang === "en" ? `Last Sync: ${formattedTime}` : `Letzter Sync: ${formattedTime}`}
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] text-muted ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
      <span>{labelText}</span>
    </span>
  );
}
