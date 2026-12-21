"use client";

import Link from "next/link";
import { LogoMark } from "./Header";
import { AiGeneratedLabel } from "./AiGeneratedLabel";
import { useLanguage } from "@/context/LanguageContext";

const socialLinks = [
  { label: "TikTok", href: "https://www.tiktok.com/@aiacteu" },
  { label: "YouTube", href: "https://www.youtube.com/@AIActEU" },
  { label: "X (Twitter)", href: "https://x.com/AIActEUR" },
  { label: "GitHub", href: "https://github.com/OrhanHero/AIActEU" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-20 border-t-2 border-foreground bg-surface text-sm text-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark className="h-7 w-7" />
            <span className="font-serif-heading text-xl font-bold tracking-tight text-foreground">
              AIActEU
            </span>
          </Link>
          <p className="text-xs leading-relaxed text-muted">{t("footerText")}</p>
          <p className="mt-1 font-mono text-[11px] text-muted">
            Open-Source Governance:{" "}
            <a
              href="https://github.com/OrhanHero/AIActEU"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
            >
              github.com/OrhanHero/AIActEU
            </a>
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-foreground">
            {t("footerLegal")}
          </h3>
          <ul className="flex flex-col gap-2 text-xs">
            <li>
              <Link href="/ueber-uns" className="transition-colors hover:text-foreground">
                {t("navUeberUns")}
              </Link>
            </li>
            <li>
              <Link href="/compliance" className="transition-colors hover:text-foreground">
                {t("complianceTitle")}
              </Link>
            </li>
            <li>
              <Link href="/impressum" className="transition-colors hover:text-foreground">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="transition-colors hover:text-foreground">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-foreground">
            {t("footerRedaktion")}
          </h3>
          <p className="mb-3 text-xs leading-relaxed text-muted">{t("complianceDesc")}</p>
          <div className="flex flex-wrap items-center gap-3">
            <AiGeneratedLabel />
            <a
              href="https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-primary hover:underline"
            >
              EU-Leitfaden ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-foreground">
            Netzwerk
          </h3>
          <ul className="flex flex-col gap-2 text-xs">
            {socialLinks.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  <span>{social.label}</span>
                  <span className="text-[10px] text-muted">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-5 text-xs text-muted">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} AIActEU · Europäischer KI- &amp; Governance-Informationsdienst</span>
          <span className="font-mono text-[11px]">Verordnung (EU) 2024/1689</span>
        </div>
      </div>
    </footer>
  );
}
