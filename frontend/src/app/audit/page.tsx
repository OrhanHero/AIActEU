"use client";

import { useState } from "react";
import Link from "next/link";

interface DatasetEntry {
  name: string;
  category: "Web" | "Books" | "Code" | "Media";
  license: string;
  optOutVerified: boolean;
}

interface ArticleItem {
  article: string;
  title: string;
  desc: string;
}

type RoleOption = "deployer" | "provider";

const HIGH_RISK_DOMAINS = new Set([
  "recruitment_and_hr",
  "worker_management",
  "biometrics",
  "critical_infrastructure",
  "law_enforcement",
  "education_and_vocational_training",
  "creditworthiness_scoring",
  "insurance_risk_pricing",
  "essential_public_services",
  "tax_risk_audit_scoring",
]);

const FRIA_TRIGGER_DOMAINS = new Set([
  "creditworthiness_scoring",
  "insurance_risk_pricing",
  "essential_public_services",
]);

const PROHIBITED_LABELS: Record<string, string> = {
  none: "Keine verbotene Praktik (Standard)",
  workplace_emotion_recognition: "Emotionserkennung am Arbeitsplatz / in Bildung (Art. 5(1)(f))",
  social_scoring: "Social Scoring von Personen (Art. 5(1)(c))",
  subliminal_manipulation: "Unterschwellige Manipulation / Ausnutzung (Art. 5(1)(a)–(b))",
  untargeted_facial_scraping: "Ungezieltes Scraping von Gesichtsbildern (Art. 5(1)(e))",
  biometric_categorization_sensitive: "Biometrische Kategorisierung sensibler Merkmale (Art. 5(1)(g))",
};

const DOMAIN_OPTIONS = [
  { value: "tax_advisory_briefing", label: "Steuerberatung & Mandanten-Briefing (KMU / Kanzlei)" },
  { value: "corporate_controlling", label: "Unternehmensplanung, BWA & Controlling" },
  { value: "customer_service", label: "Kundenservice & dialogorientierte Chatbots" },
  { value: "recruitment_and_hr", label: "Personalwesen, Recruiting & CV-Screening (Anhang III Punkt 4)" },
  { value: "worker_management", label: "Mitarbeitersteuerung & Leistungsbewertung (Anhang III Punkt 4)" },
  { value: "creditworthiness_scoring", label: "Kreditwürdigkeitsprüfung / Scoring (Anhang III Punkt 5(b))" },
  { value: "insurance_risk_pricing", label: "Versicherungs-Risikobewertung & Pricing (Anhang III Punkt 5(c))" },
  { value: "essential_public_services", label: "Wesentliche öffentliche Dienste & Leistungen (Anhang III Punkt 5(a))" },
  { value: "tax_risk_audit_scoring", label: "Steuerliches Risikoprüfungs-Scoring (Anhang III analog)" },
  { value: "critical_infrastructure", label: "Kritische Infrastrukturen (Anhang III Punkt 2)" },
  { value: "education_and_vocational_training", label: "Bildung, Prüfungen & Zulassung (Anhang III Punkt 3)" },
  { value: "law_enforcement", label: "Justiz & Strafverfolgung (Anhang III Punkt 6)" },
  { value: "biometrics", label: "Biometrische Identifikation (Anhang III Punkt 1)" },
  { value: "general", label: "Allgemeine Informationsverarbeitung, OCR & Spamfilter" },
];

interface QuickPreset {
  id: string;
  label: string;
  hint: string;
  apply: {
    modelName: string;
    role: RoleOption;
    domain: string;
    autonomousDecision: boolean;
    biometricIdentification: boolean;
    publicSpaceDeployment: boolean;
    prohibitedPractice: string;
    generativeAI: boolean;
    publicOrCreditDeployer: boolean;
    art6_3Derogation: boolean;
  };
}

const QUICK_PRESETS: QuickPreset[] = [
  {
    id: "tax-briefing",
    label: "Steuerkanzlei Mandanten-Briefing",
    hint: "Art. 50 · Transparenz",
    apply: {
      modelName: "Kanzlei-Briefing-Assistent",
      role: "deployer",
      domain: "tax_advisory_briefing",
      autonomousDecision: false,
      biometricIdentification: false,
      publicSpaceDeployment: false,
      prohibitedPractice: "none",
      generativeAI: true,
      publicOrCreditDeployer: false,
      art6_3Derogation: false,
    },
  },
  {
    id: "credit-scoring",
    label: "KMU Kredit-Scoring",
    hint: "Anhang III + Art. 27 FRIA",
    apply: {
      modelName: "Kredit-Scorer-Pro",
      role: "deployer",
      domain: "creditworthiness_scoring",
      autonomousDecision: true,
      biometricIdentification: false,
      publicSpaceDeployment: false,
      prohibitedPractice: "none",
      generativeAI: false,
      publicOrCreditDeployer: true,
      art6_3Derogation: false,
    },
  },
  {
    id: "hr-pdf-check",
    label: "HR-PDF-Formatprüfer",
    hint: "Art. 6(3) Ausnahme",
    apply: {
      modelName: "Bewerbungs-PDF-Checker",
      role: "provider",
      domain: "recruitment_and_hr",
      autonomousDecision: false,
      biometricIdentification: false,
      publicSpaceDeployment: false,
      prohibitedPractice: "none",
      generativeAI: false,
      publicOrCreditDeployer: false,
      art6_3Derogation: true,
    },
  },
  {
    id: "emotion-workplace",
    label: "Arbeitsplatz-Emotionserkennung",
    hint: "Art. 5 · Verbot",
    apply: {
      modelName: "Meeting-Emotion-Tracker",
      role: "deployer",
      domain: "worker_management",
      autonomousDecision: false,
      biometricIdentification: false,
      publicSpaceDeployment: false,
      prohibitedPractice: "workplace_emotion_recognition",
      generativeAI: false,
      publicOrCreditDeployer: false,
      art6_3Derogation: false,
    },
  },
];

export default function AuditPage() {
  const [activeTab, setActiveTab] = useState<"classifier" | "sbom" | "cicd">("classifier");

  // Classifier State (parity with aiact/__init__.py ModelProfile)
  const [modelName, setModelName] = useState("Kanzlei-Briefing-Assistent");
  const [role, setRole] = useState<RoleOption>("deployer");
  const [domain, setDomain] = useState("tax_advisory_briefing");
  const [autonomousDecision, setAutonomousDecision] = useState(false);
  const [biometricIdentification, setBiometricIdentification] = useState(false);
  const [publicSpaceDeployment, setPublicSpaceDeployment] = useState(false);
  const [prohibitedPractice, setProhibitedPractice] = useState("none");
  const [generativeAI, setGenerativeAI] = useState(true);
  const [publicOrCreditDeployer, setPublicOrCreditDeployer] = useState(false);
  const [art6_3Derogation, setArt6_3Derogation] = useState(false);

  // SBOM State
  const [modelArchitecture, setModelArchitecture] = useState("Transformer-Decoder");
  const [totalFlops, setTotalFlops] = useState("5e23");
  const [energyKwh, setEnergyKwh] = useState(1200);
  const [datasets, setDatasets] = useState<DatasetEntry[]>([
    { name: "EurLex-2026-DE", category: "Books", license: "Public Domain", optOutVerified: true },
    { name: "OpenCode-Enterprise-Subset", category: "Code", license: "Apache-2.0", optOutVerified: true },
  ]);
  const [newDatasetName, setNewDatasetName] = useState("");
  const [newDatasetCategory, setNewDatasetCategory] = useState<"Web" | "Books" | "Code" | "Media">("Web");

  const applyPreset = (preset: QuickPreset) => {
    const p = preset.apply;
    setModelName(p.modelName);
    setRole(p.role);
    setDomain(p.domain);
    setAutonomousDecision(p.autonomousDecision);
    setBiometricIdentification(p.biometricIdentification);
    setPublicSpaceDeployment(p.publicSpaceDeployment);
    setProhibitedPractice(p.prohibitedPractice);
    setGenerativeAI(p.generativeAI);
    setPublicOrCreditDeployer(p.publicOrCreditDeployer);
    setArt6_3Derogation(p.art6_3Derogation);
  };

  // Risk Classification Logic (mirrors aiact/__init__.py RiskClassifier)
  const isAnnexIIIDomain = HIGH_RISK_DOMAINS.has(domain);
  const canApplyArt6_3 = isAnnexIIIDomain && !autonomousDecision;
  const isProhibited =
    prohibitedPractice !== "none" || (biometricIdentification && publicSpaceDeployment);

  let normalizedTier: "prohibited" | "high_risk" | "limited_transparency" | "minimal" = "minimal";
  let riskTier = "Minimal / Niedriges Risiko (Title IV)";
  let riskColor: "rose" | "amber" | "blue" | "emerald" = "emerald";
  let friaRequired = false;
  let art6_3ExceptionApplied = false;
  const mandatoryArticles: ArticleItem[] = [];

  if (isProhibited) {
    normalizedTier = "prohibited";
    riskTier = "Verbotene KI-Praktik (Title II, Art. 5)";
    riskColor = "rose";
    mandatoryArticles.push({
      article: "Art. 5",
      title: "Verbotene KI-Praktiken (seit 02.02.2025)",
      desc: "Systeme mit unannehmbarem Risiko dürfen in der Europäischen Union nicht in Verkehr gebracht oder betrieben werden.",
    });
  } else if (canApplyArt6_3 && art6_3Derogation) {
    art6_3ExceptionApplied = true;
    mandatoryArticles.push(
      {
        article: "Art. 6(3)–(4)",
        title: "Dokumentierte Ausnahmeprüfung",
        desc: "Schriftlicher Nachweis, dass nur eine eng begrenzte Verfahrens- oder Vorbereitungsaufgabe ohne wesentlichen Einfluss auf die Entscheidung vorliegt.",
      },
      {
        article: "Art. 49(2)",
        title: "Registrierung in der EU-Datenbank",
        desc: "Trotz Ausnahme von Hochrisiko-Pflichten besteht eine Registrierungspflicht in der EU-Datenbank für Anbieter.",
      }
    );
    if (generativeAI) {
      normalizedTier = "limited_transparency";
      riskTier = "Begrenztes Risiko / Art. 6(3)-Ausnahme (Title III/IV)";
      riskColor = "blue";
      mandatoryArticles.push({
        article: "Art. 50",
        title: "Transparenz- & Kennzeichnungspflicht",
        desc: "Offenlegung gegenüber Nutzenden sowie maschinenlesbare Kennzeichnung synthetischer Inhalte.",
      });
    } else {
      normalizedTier = "minimal";
      riskTier = "Minimal / Art. 6(3)-Ausnahme (Title III)";
      riskColor = "emerald";
    }
  } else if (isAnnexIIIDomain || autonomousDecision) {
    normalizedTier = "high_risk";
    riskTier = "Hochrisiko-KI-System (Anhang III)";
    riskColor = "amber";
    friaRequired = publicOrCreditDeployer || FRIA_TRIGGER_DOMAINS.has(domain);
    mandatoryArticles.push(
      { article: "Art. 9", title: "Risikomanagementsystem", desc: "Fortlaufender iterativer Prozess über den gesamten Lebenszyklus." },
      { article: "Art. 10", title: "Daten & Daten-Governance", desc: "Repräsentative, relevante und verzerrungsarme Trainings- und Testdaten." },
      { article: "Art. 11", title: "Technische Dokumentation", desc: "Vollständige Dokumentation gemäß Anhang IV vor Inverkehrbringen." },
      { article: "Art. 12", title: "Protokollierung (Logging)", desc: "Automatische Aufzeichnung von Ereignissen zur Rückverfolgbarkeit." },
      { article: "Art. 13", title: "Transparenz für Betreiber", desc: "Verständliche Gebrauchsanweisung inkl. Leistungs- und Einsatzgrenzen." },
      { article: "Art. 14", title: "Menschliche Aufsicht", desc: "Human-in-the-Loop- oder Human-on-the-Loop-Eingriffsmöglichkeiten." },
      { article: "Art. 15", title: "Genauigkeit, Robustheit & Cybersecurity", desc: "Angemessene Leistungs- und Sicherheitsniveaus über den Lebenszyklus." }
    );
    if (friaRequired) {
      mandatoryArticles.push({
        article: "Art. 27",
        title: "Grundrechte-Folgenabschätzung (FRIA)",
        desc: "Verpflichtende Vorabprüfung für öffentliche Stellen sowie Betreiber von Kredit- und Versicherungs-Scoring-Systemen.",
      });
    }
    if (role === "deployer") {
      mandatoryArticles.push({
        article: "Art. 26",
        title: "Betreiberpflichten (Deployer)",
        desc: "Bestimmungsgemäßer Einsatz, kompetente Aufsichtspersonen, Log-Aufbewahrung und Meldepflichten bei Vorfällen.",
      });
    }
    if (generativeAI) {
      mandatoryArticles.push({
        article: "Art. 50",
        title: "Kennzeichnungspflicht KI-generierter Inhalte",
        desc: "Sichtbare Offenlegung und maschinenlesbare Kennzeichnung (z. B. C2PA) ab 02.08.2026.",
      });
    }
  } else if (generativeAI) {
    normalizedTier = "limited_transparency";
    riskTier = "Begrenztes Risiko / Transparenzpflicht (Title IV)";
    riskColor = "blue";
    mandatoryArticles.push({
      article: "Art. 50",
      title: "Transparenz- & Kennzeichnungspflicht",
      desc: "Nutzende müssen erkennen, dass sie mit KI interagieren bzw. Inhalte KI-generiert sind (seit 02.08.2026).",
    });
  } else {
    normalizedTier = "minimal";
    riskTier = "Minimal / Niedriges Risiko (Title IV)";
    riskColor = "emerald";
    mandatoryArticles.push({
      article: "Freiwillig",
      title: "Verhaltenskodex & interne KI-Leitlinie",
      desc: "Keine spezifischen Hochrisiko- oder Transparenzpflichten nach EU AI Act; allgemeine DSGVO- und Berufsrechtspflichten bleiben unberührt.",
    });
  }

  const handleAddDataset = () => {
    if (!newDatasetName.trim()) return;
    setDatasets([
      ...datasets,
      {
        name: newDatasetName.trim(),
        category: newDatasetCategory,
        license: "Standard License",
        optOutVerified: true,
      },
    ]);
    setNewDatasetName("");
  };

  const buildReportObject = () => ({
    reportId: `AIACT-AUDIT-${Date.now().toString(36).toUpperCase()}`,
    generatedAtUtc: new Date().toISOString(),
    disclaimer:
      "Automatische Orientierungshilfe ohne Rechtsberatung. Verbindliche Einordnung durch Rechts-/Steuerberatung prüfen.",
    system: {
      modelName,
      role,
      architecture: modelArchitecture,
      domain,
      autonomousDecision,
      biometricIdentification,
      publicSpaceDeployment,
      prohibitedPractice: prohibitedPractice === "none" ? null : prohibitedPractice,
      generativeAI,
      publicOrCreditDeployer,
      art6_3Derogation: canApplyArt6_3 && art6_3Derogation,
      totalFlops,
      energyKwh,
    },
    assessment: {
      framework: "Regulation (EU) 2024/1689 (EU AI Act)",
      normalizedTier,
      riskTier,
      friaRequired,
      art6_3ExceptionApplied,
      mandatoryArticles: mandatoryArticles.map((a) => `${a.article}: ${a.title}`),
    },
    sbom: {
      schemaVersion: "AIActEU-SBOM-1.0",
      datasetCount: datasets.length,
      datasets,
    },
  });

  const slugName = modelName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ki-system";

  const handleDownloadJson = () => {
    const report = buildReportObject();
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugName}-aiact-audit.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadMarkdown = () => {
    const r = buildReportObject();
    const lines = [
      `# EU AI Act KMU-Prüfprotokoll — ${r.system.modelName}`,
      "",
      `- **Berichts-ID:** \`${r.reportId}\``,
      `- **Erstellt (UTC):** \`${r.generatedAtUtc}\``,
      `- **Rechtsrahmen:** ${r.assessment.framework}`,
      `- **Rolle:** ${role === "deployer" ? "Betreiber / KMU (Deployer)" : "Anbieter / Entwickler (Provider)"}`,
      `- **Einsatz-Domäne:** \`${domain}\``,
      `- **Ermittelter Risiko-Tier:** **${r.assessment.riskTier}** (\`${normalizedTier}\`)`,
      `- **Art. 6(3) Ausnahme angewendet:** ${art6_3ExceptionApplied ? "Ja (Nachweis nach Art. 6(4) & Art. 49(2) erforderlich)" : "Nein"}`,
      `- **Art. 27 FRIA erforderlich:** ${friaRequired ? "Ja" : "Nein"}`,
      "",
      "## Anwendbare Vorschriften & Pflichten",
      "",
      ...mandatoryArticles.map((a) => `- [ ] **${a.article} — ${a.title}:** ${a.desc}`),
      "",
      "## AI-SBOM / Trainings- & Wissensdaten (Art. 53)",
      "",
      `- **Architektur:** \`${modelArchitecture}\` · **Compute:** \`${totalFlops}\` FLOPs · **Energie:** ${energyKwh} kWh`,
      "",
      "| Datensatz | Kategorie | Lizenz | Opt-Out geprüft |",
      "|---|---|---|---|",
      ...datasets.map((d) => `| ${d.name} | ${d.category} | ${d.license} | ${d.optOutVerified ? "Ja" : "Offen"} |`),
      "",
      "---",
      "",
      `> *Hinweis:* ${r.disclaimer} Diese Auswertung läuft zu 100 % lokal im Browser; es werden keine Eingaben an Server übertragen.`,
      "",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugName}-pruefprotokoll.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold text-blue-400">
          <span>EU AI ACT (VO (EU) 2024/1689)</span>
          <span>·</span>
          <span>100 % LOKAL IM BROWSER</span>
        </div>
        <h1 className="mt-4 font-serif-heading text-3xl font-black tracking-tight text-foreground sm:text-5xl">
          KMU-Selbstcheck &amp; Compliance Playground
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Prüfe KI-Systeme für KMU und Steuer-/Unternehmensberatungen direkt im Browser gegen Art. 5,
          Anhang III, Art. 6(3)-Ausnahmen, Art. 27 (FRIA) und Art. 50 — inklusive AI-SBOM-Manifest und
          Markdown-Prüfprotokoll. Es werden keine Eingaben an Server übertragen.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="mb-8 flex justify-center">
        <div className="inline-flex flex-wrap justify-center rounded-sm border border-border/80 bg-surface/60 p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("classifier")}
            className={`rounded-lg px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "classifier"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted hover:text-foreground"
            }`}
          >
            Risiko-Klassifikator (Art. 5 / III / 6(3))
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sbom")}
            className={`rounded-lg px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "sbom"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted hover:text-foreground"
            }`}
          >
            Art. 53 GPAI &amp; SBOM Generator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("cicd")}
            className={`rounded-lg px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
              activeTab === "cicd"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted hover:text-foreground"
            }`}
          >
            CI/CD &amp; Lokal-Benchmark
          </button>
        </div>
      </div>

      {/* TAB 1: CLASSIFIER */}
      {activeTab === "classifier" && (
        <div className="space-y-6">
          {/* Quick Presets */}
          <div className="rounded-sm border border-border bg-surface p-4">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              Schnell-Szenarien (KMU &amp; Kanzlei)
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="rounded-sm border border-border bg-background/50 px-3 py-2 text-left transition-colors hover:border-cyan hover:bg-surface"
                >
                  <div className="text-xs font-semibold text-foreground">{preset.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-cyan">{preset.hint}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Form Controls */}
            <div className="rounded-sm border border-border bg-surface p-6 lg:col-span-6">
              <h2 className="mb-4 text-base font-bold text-foreground">1. System-Spezifikation eingeben</h2>

              <div className="space-y-4 text-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                      Modell- / Systemname
                    </label>
                    <input
                      type="text"
                      value={modelName}
                      onChange={(e) => setModelName(e.target.value)}
                      className="w-full rounded-sm border border-border bg-background/50 px-3.5 py-2 text-foreground focus:border-primary focus:outline-none"
                      placeholder="z. B. Kanzlei-Briefing-Assistent"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                      Rolle im EU AI Act
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as RoleOption)}
                      className="w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="deployer">Betreiber / KMU (Deployer)</option>
                      <option value="provider">Anbieter / Entwickler (Provider)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                    Einsatz-Domäne (Anhang III &amp; KMU-Praxis)
                  </label>
                  <select
                    value={domain}
                    onChange={(e) => {
                      const next = e.target.value;
                      setDomain(next);
                      if (!HIGH_RISK_DOMAINS.has(next)) setArt6_3Derogation(false);
                    }}
                    className="w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-foreground focus:border-primary focus:outline-none"
                  >
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                    Verbotene Praktik (Art. 5 Prüfung)
                  </label>
                  <select
                    value={prohibitedPractice}
                    onChange={(e) => setProhibitedPractice(e.target.value)}
                    className="w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-foreground focus:border-primary focus:outline-none"
                  >
                    {Object.entries(PROHIBITED_LABELS).map(([val, label]) => (
                      <option key={val} value={val}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Toggles */}
                <div className="space-y-2.5 pt-1">
                  <label className="flex items-center justify-between gap-3 rounded-sm border border-border/60 bg-surface/40 p-3">
                    <div>
                      <span className="font-semibold text-foreground">Autonome Entscheidungsfindung</span>
                      <p className="text-xs text-muted">
                        Wesentliche Entscheidung ohne zwingende menschliche Zwischenfreigabe?
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={autonomousDecision}
                      onChange={(e) => {
                        setAutonomousDecision(e.target.checked);
                        if (e.target.checked) setArt6_3Derogation(false);
                      }}
                      className="h-5 w-5 shrink-0 accent-primary"
                    />
                  </label>

                  {canApplyArt6_3 && (
                    <label className="flex items-center justify-between gap-3 rounded-sm border border-cyan/40 bg-cyan/5 p-3">
                      <div>
                        <span className="font-semibold text-foreground">Art. 6(3) Ausnahmeprüfung erfüllt</span>
                        <p className="text-xs text-muted">
                          Reine Verfahrens- oder Vorbereitungsaufgabe ohne wesentlichen Einfluss auf das Ergebnis?
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={art6_3Derogation}
                        onChange={(e) => setArt6_3Derogation(e.target.checked)}
                        className="h-5 w-5 shrink-0 accent-primary"
                      />
                    </label>
                  )}

                  <label className="flex items-center justify-between gap-3 rounded-sm border border-border/60 bg-surface/40 p-3">
                    <div>
                      <span className="font-semibold text-foreground">
                        Öffentliche Stelle / Kredit- oder Versicherungs-Betreiber (Art. 27)
                      </span>
                      <p className="text-xs text-muted">
                        Löst bei Hochrisiko-Einsatz eine Grundrechte-Folgenabschätzung (FRIA) aus.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={publicOrCreditDeployer}
                      onChange={(e) => setPublicOrCreditDeployer(e.target.checked)}
                      className="h-5 w-5 shrink-0 accent-primary"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-3 rounded-sm border border-border/60 bg-surface/40 p-3">
                    <div>
                      <span className="font-semibold text-foreground">Generative KI / Chatbot (Art. 50)</span>
                      <p className="text-xs text-muted">
                        Interaktion mit Nutzenden oder Erzeugung synthetischer Texte/Bilder/Audios?
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={generativeAI}
                      onChange={(e) => setGenerativeAI(e.target.checked)}
                      className="h-5 w-5 shrink-0 accent-primary"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-3 rounded-sm border border-border/60 bg-surface/40 p-3">
                    <div>
                      <span className="font-semibold text-foreground">Biometrische Fernidentifikation</span>
                      <p className="text-xs text-muted">
                        Erfassung von Gesichtszügen, Stimmmustern oder Verhaltensmerkmalen?
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={biometricIdentification}
                      onChange={(e) => setBiometricIdentification(e.target.checked)}
                      className="h-5 w-5 shrink-0 accent-primary"
                    />
                  </label>

                  {biometricIdentification && (
                    <label className="flex items-center justify-between gap-3 rounded-sm border border-rose-500/40 bg-rose-50 p-3 dark:bg-rose-950/20">
                      <div>
                        <span className="font-semibold text-rose-700 dark:text-rose-300">
                          Öffentlich zugänglicher Raum
                        </span>
                        <p className="text-xs text-rose-700/80 dark:text-rose-200/70">
                          Echtzeit-Einsatz im öffentlichen Raum (Verbot nach Art. 5)?
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={publicSpaceDeployment}
                        onChange={(e) => setPublicSpaceDeployment(e.target.checked)}
                        className="h-5 w-5 shrink-0 accent-rose-600"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Live Audit Result */}
            <div className="flex flex-col justify-between rounded-sm border border-border bg-surface p-6 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-foreground">2. Regulatorische Einschätzung</h2>
                  <span className="font-mono text-xs text-muted">Stand: Dez 2026</span>
                </div>

                {/* Risk Badge Card */}
                <div
                  className={`mt-4 rounded-sm border p-5 ${
                    riskColor === "rose"
                      ? "border-rose-500/40 bg-rose-50 dark:bg-rose-950/30"
                      : riskColor === "amber"
                        ? "border-amber-500/40 bg-amber-50 dark:bg-amber-950/30"
                        : riskColor === "blue"
                          ? "border-blue-500/40 bg-blue-50 dark:bg-blue-950/30"
                          : "border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                    <span>Ermittelter Risiko-Tier</span>
                    {art6_3ExceptionApplied && (
                      <span className="rounded-sm border border-cyan/40 bg-cyan/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan">
                        Art. 6(3)
                      </span>
                    )}
                    {friaRequired && (
                      <span className="rounded-sm border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-400">
                        Art. 27 FRIA
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 font-serif-heading text-2xl font-black ${
                      riskColor === "rose"
                        ? "text-rose-700 dark:text-rose-400"
                        : riskColor === "amber"
                          ? "text-amber-700 dark:text-amber-400"
                          : riskColor === "blue"
                            ? "text-blue-700 dark:text-blue-400"
                            : "text-emerald-700 dark:text-emerald-400"
                    }`}
                  >
                    {riskTier}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/80">
                    {riskColor === "rose" &&
                      "Achtung: Systeme dieser Kategorie dürfen in der EU seit 02.02.2025 nicht in Verkehr gebracht oder betrieben werden."}
                    {riskColor === "amber" &&
                      "Vollgeltung ab 02.08.2027: Es gelten strenge Pflichten für Risikomanagement, Datenqualität, Dokumentation (Anhang IV), Logging und menschliche Aufsicht."}
                    {riskColor === "blue" &&
                      "Transparenzauflagen nach Art. 50: Nutzende müssen über KI-Interaktion informiert und synthetische Inhalte gekennzeichnet werden."}
                    {riskColor === "emerald" &&
                      "Kein Hochrisiko-System im Rahmen dieser Eingabe. Bei Art. 6(3)-Ausnahme bleiben Dokumentations- und Registrierungspflichten (Art. 6(4), 49(2)) bestehen."}
                  </p>
                </div>

                {/* Mandatory Checklist */}
                <div className="mt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Relevante Rechtsvorschriften &amp; Artikel ({mandatoryArticles.length})
                  </h3>
                  <div className="mt-3 space-y-2">
                    {mandatoryArticles.map((item) => (
                      <div key={item.article} className="rounded-sm border border-border/60 bg-surface/50 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-primary">{item.article}</span>
                          <span className="text-[11px] font-semibold text-foreground">{item.title}</span>
                        </div>
                        <p className="mt-1 text-xs text-muted">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 border-t border-border/60 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-all hover:bg-primary/90"
                    >
                      Audit &amp; SBOM (.json)
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadMarkdown}
                      className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/60 px-4 py-2 text-xs font-bold text-foreground transition-all hover:border-cyan"
                    >
                      Prüfprotokoll (.md)
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                  Hinweis: Unverbindliche Orientierungshilfe für KMU und Kanzleien (keine Rechtsberatung).
                  Berechnung und Export erfolgen vollständig lokal in deinem Browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GPAI & SBOM */}
      {activeTab === "sbom" && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* SBOM Metadata */}
          <div className="space-y-4 rounded-sm border border-border bg-surface p-6 lg:col-span-5">
            <h2 className="text-base font-bold text-foreground">General-Purpose AI (GPAI) Spezifikation</h2>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-muted">Modell-Architektur</label>
              <input
                type="text"
                value={modelArchitecture}
                onChange={(e) => setModelArchitecture(e.target.value)}
                className="w-full rounded-sm border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                Trainings-Compute (FLOPs)
              </label>
              <input
                type="text"
                value={totalFlops}
                onChange={(e) => setTotalFlops(e.target.value)}
                className="w-full rounded-sm border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground"
                placeholder="z. B. 1.5e25"
              />
              <span className="mt-1 block text-[11px] text-muted">
                Schwellenwert für systemisches Risiko (Art. 51): ≥ 10²⁵ FLOPs
              </span>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-muted">
                Energieverbrauch (kWh)
              </label>
              <input
                type="number"
                value={energyKwh}
                onChange={(e) => setEnergyKwh(Number(e.target.value))}
                className="w-full rounded-sm border border-border bg-background/50 px-3.5 py-2 text-sm text-foreground"
              />
            </div>

            {/* Add Dataset Form */}
            <div className="border-t border-border/60 pt-4">
              <h3 className="mb-2 text-xs font-bold uppercase text-foreground">
                Datensatz zur Lineage hinzufügen
              </h3>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Datensatz-Name..."
                  value={newDatasetName}
                  onChange={(e) => setNewDatasetName(e.target.value)}
                  className="w-full rounded-sm border border-border bg-background/50 px-3 py-1.5 text-xs text-foreground"
                />
                <div className="flex gap-2">
                  <select
                    value={newDatasetCategory}
                    onChange={(e) =>
                      setNewDatasetCategory(e.target.value as "Web" | "Books" | "Code" | "Media")
                    }
                    className="w-1/2 rounded-sm border border-border bg-surface px-3 py-1.5 text-xs text-foreground"
                  >
                    <option value="Web">Web-Daten</option>
                    <option value="Books">Bücher / Rechtstexte</option>
                    <option value="Code">Code</option>
                    <option value="Media">Medien</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddDataset}
                    className="w-1/2 rounded-sm border border-primary bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/20"
                  >
                    + Hinzufügen
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Generated SBOM Preview */}
          <div className="flex flex-col justify-between rounded-sm border border-border bg-surface p-6 lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-foreground">
                  KI Software Bill of Materials (Art. 53)
                </h2>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-950/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  AIActEU SBOM v1.0
                </span>
              </div>

              {/* Dataset Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border/80 text-[10px] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="py-2">Datensatz</th>
                      <th className="py-2">Kategorie</th>
                      <th className="py-2">Lizenz</th>
                      <th className="py-2">Opt-Out</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    {datasets.map((d, i) => (
                      <tr key={`${d.name}-${i}`}>
                        <td className="py-2.5 font-semibold text-foreground">{d.name}</td>
                        <td className="py-2.5 text-muted">{d.category}</td>
                        <td className="py-2.5 text-muted">{d.license}</td>
                        <td className="py-2.5 text-emerald-400">
                          {d.optOutVerified ? "Verifiziert" : "Offen"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* JSON Snippet */}
              <div className="mt-4 max-h-48 overflow-x-auto rounded-sm border border-border/80 bg-background p-3 font-mono text-[11px] text-emerald-400">
                <pre>{JSON.stringify({ datasetCount: datasets.length, lineage: datasets }, null, 2)}</pre>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-border/60 pt-4">
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/60 px-4 py-2 text-xs font-bold text-foreground transition-all hover:border-cyan"
              >
                Prüfprotokoll (.md)
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-all hover:bg-primary/90"
              >
                Vollständiges SBOM-Manifest (.json)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CI/CD & LOCAL BENCHMARK */}
      {activeTab === "cicd" && (
        <div className="rounded-sm border border-border bg-surface p-6 lg:p-8">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-foreground">
              CLI, Lokaler Ollama-Benchmark &amp; GitHub Actions
            </h2>
            <p className="mt-2 text-sm text-muted">
              Führe Klassifikation, AI-SBOM-Export und den 32-Fälle-Benchmark direkt lokal (z. B. mit
              Ollama, LM Studio oder vLLM ohne Cloud-API) oder automatisiert in CI/CD aus.
            </p>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
              1. Einzelprüfung &amp; Baseline-Benchmark
            </h3>
            <div className="mt-2 overflow-x-auto rounded-sm border border-border/80 bg-background p-3 font-mono text-xs text-blue-300">
              <pre>{`python -m aiact.cli --config model-spec.json --output report.json
python -m aiact.cli --run-benchmark --output baseline.json --markdown-out report.md`}</pre>
            </div>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
              2. Phase-2-Benchmark lokal mit Ollama (Two-Pass Verifier + Vergleich)
            </h3>
            <div className="mt-2 overflow-x-auto rounded-sm border border-border/80 bg-background p-3 font-mono text-xs text-emerald-300">
              <pre>{`python -m aiact.cli --run-benchmark \\
  --adapter openai_compatible \\
  --base-url http://localhost:11434/v1 \\
  --model qwen2.5:14b \\
  --strategy agentic_verifier \\
  --unstructured \\
  --output results_local.json \\
  --markdown-out report_local.md

python -m aiact.cli --compare baseline.json results_local.json \\
  --output comparison.json --markdown-out comparison.md`}</pre>
            </div>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
              3. GitHub Actions Workflow (.github/workflows/ci.yml)
            </h3>
            <div className="mt-2 overflow-x-auto rounded-sm border border-border/80 bg-background p-3 font-mono text-xs text-amber-300">
              <pre>{`name: EU AI Act Check
on: [pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -e .
      - run: python -m aiact.cli --run-benchmark --output benchmark-ci.json`}</pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="https://github.com/OrhanHero/AIActEU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-foreground px-4 py-2 text-xs font-bold text-background transition-all"
              >
                GitHub Repository ansehen ↗
              </Link>
              <Link
                href="/forschung"
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-4 py-2 text-xs font-bold text-foreground transition-all hover:border-cyan"
              >
                Forschungs-Explorer öffnen →
              </Link>
              <Link
                href="/compliance"
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-4 py-2 text-xs font-bold text-foreground transition-all hover:border-cyan"
              >
                Compliance Center →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
