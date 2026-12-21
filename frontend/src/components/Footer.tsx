"use client";

import Link from "next/link";
import { LogoMark } from "./Header";
import { useLanguage } from "@/context/LanguageContext";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/OrhanHero/AIActEU" },
  { label: "YouTube", href: "https://www.youtube.com/@AIActEU" },
  { label: "X", href: "https://x.com/AIActEUR" },
  { label: "TikTok", href: "https://www.tiktok.com/@aiacteu" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-24 border-t border-border bg-surface text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-5">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark className="h-6 w-6" />
            <span className="text-base font-semibold tracking-tight text-foreground">AIActEU</span>
          </Link>
          <p className="max-w-sm text-xs leading-relaxed text-muted">{t("footerText")}</p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-3 text-xs font-semibold text-foreground">Plattform</h3>
          <ul className="flex flex-col gap-2 text-xs">
            <li><Link href="/forschung" className="hover:text-foreground">Forschung &amp; Methodik</Link></li>
            <li><Link href="/compliance" className="hover:text-foreground">Compliance Center</Link></li>
            <li><Link href="/verzeichnis" className="hover:text-foreground">Modell-Register</Link></li>
            <li><Link href="/ki-analyse" className="hover:text-foreground">Benchmarks</Link></li>
            <li><Link href="/audit" className="hover:text-foreground">Risiko-Klassifikator</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-3 text-xs font-semibold text-foreground">{t("footerLegal")}</h3>
          <ul className="flex flex-col gap-2 text-xs">
            <li><Link href="/ueber-uns" className="hover:text-foreground">{t("navUeberUns")}</Link></li>
            <li><Link href="/quellen" className="hover:text-foreground">Quellenverzeichnis</Link></li>
            <li><Link href="/impressum" className="hover:text-foreground">Impressum</Link></li>
            <li><Link href="/datenschutz" className="hover:text-foreground">Datenschutz</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-3 text-xs font-semibold text-foreground">Netzwerk</h3>
          <ul className="flex flex-col gap-2 text-xs">
            {socialLinks.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 py-6 text-xs text-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 sm:px-8">
          <span>© {new Date().getFullYear()} AIActEU · Europäische KI-Forschung &amp; Governance</span>
          <span className="font-mono text-[11px]">Verordnung (EU) 2024/1689 · Art. 50 Transparenz</span>
        </div>
      </div>
    </footer>
  );
}
