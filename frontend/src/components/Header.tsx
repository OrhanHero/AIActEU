"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { SearchBox } from "./SearchBox";
import { useLanguage } from "@/context/LanguageContext";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="currentColor" className="text-foreground" />
      <path
        d="M9.5 23L16 8.5L22.5 23"
        stroke="currentColor"
        className="text-background"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 18.5H20"
        stroke="currentColor"
        className="text-background"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ToolsDropdown({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toolLinks = [
    { href: "/verzeichnis", label: "Modell-Register (Art. 53)" },
    { href: "/ki-analyse", label: "Benchmarks & KI-Analyse" },
    { href: "/audit", label: "Risiko-Klassifikator" },
    { href: "/publikationen", label: "Publikationen" },
    { href: "/quellen", label: "Quellenverzeichnis" },
    { href: "/tutorials", label: "Leitfäden" },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
      >
        <span>Research</span>
        <svg
          viewBox="0 0 24 24"
          width="13"
          height="13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-3 min-w-[224px] rounded-lg border border-border bg-surface p-1.5 shadow-sm">
          {toolLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className="block rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const primaryLinks = [
    { href: "/forschung", label: "Forschung" },
    { href: "/compliance", label: "Compliance" },
    { href: "/kategorien", label: "Themen" },
    { href: "/ueber-uns", label: t("navUeberUns") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <LogoMark className="h-7 w-7 shrink-0" />
          <span className="text-[17px] font-semibold tracking-tight text-foreground">AIActEU</span>
        </Link>

        {/* Calm Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          <ToolsDropdown />
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SearchBox className="hidden w-44 md:block" />
          <ThemeToggle />

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-hover hover:text-foreground md:hidden"
          >
            <span className="sr-only">Menü</span>
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-border bg-background px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <SearchBox onSubmit={() => setMobileOpen(false)} />
            <nav className="flex flex-col gap-1 text-sm" aria-label="Mobile Navigation">
              {[
                { href: "/forschung", label: "Forschung & Methodik" },
                { href: "/compliance", label: "Compliance Center" },
                { href: "/verzeichnis", label: "Modell-Register" },
                { href: "/ki-analyse", label: "Benchmarks & KI-Analyse" },
                { href: "/audit", label: "Risiko-Klassifikator" },
                { href: "/kategorien", label: "Themen" },
                { href: "/quellen", label: "Quellenverzeichnis" },
                { href: "/ueber-uns", label: t("navUeberUns") },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-2.5 py-2 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
