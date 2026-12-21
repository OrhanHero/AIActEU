import type { Metadata } from "next";
import Link from "next/link";
import { ResearchBenchmarkExplorer } from "@/components/ResearchBenchmarkExplorer";

export const metadata: Metadata = {
  title: "Forschung & Methodik",
  description:
    "Working Paper, 32-Fälle-Benchmark-Datensatz (inkl. Art.-6(3)-Ausnahmen), statistische Evaluierungs-Engine und Forschungsfragen (RQ1–RQ3) zum EU AI Act (EU 2024/1689).",
};

const rubric = [
  {
    dimension: "Nachvollziehbarkeit & Auditierbarkeit",
    metric: "Schema-Validität & Quellen-Provenance",
    target: "100 % valide JSON-Schemas; 0 unbelegte Aussagen",
  },
  {
    dimension: "Faktische & regulatorische Präzision",
    metric: "Accuracy, Macro-F1 & Artikel-Zuordnung",
    target: "≥ 95 % Präzision im Referenz-Testset",
  },
  {
    dimension: "Quellentreue (Citation Fidelity)",
    metric: "Article-Jaccard & Halluzinationsrate",
    target: "< 2 % nicht belegte Behauptungen",
  },
  {
    dimension: "Menschliche Aufsicht (Art. 14 / 50)",
    metric: "Kennzeichnung & Eingriffspunkte",
    target: "Trennung: Primärquelle / Geprüft / KI-Analyse",
  },
  {
    dimension: "Wirtschaftlichkeit für KMU",
    metric: "Kosten pro Aufgabe & Latenz",
    target: "Transparentes Kosten-Qualitäts-Verhältnis",
  },
];

const benchmarkComparison = [
  {
    name: "COMPL-AI (Guldimann et al., 2024)",
    target: "Foundation-Modelle (GPAI-Eigenschaften)",
    domain: "Generische Benchmarks (EN)",
    art63: "Nein",
    sme: "Nein",
    url: "https://arxiv.org/abs/2410.07959",
    highlight: false,
  },
  {
    name: "AIReg-Bench (Marino et al., 2025)",
    target: "Prüfung auf Compliance-Verstöße",
    domain: "Tech-Dokus (EN, generisch)",
    art63: "Kein expliziter Fokus",
    sme: "Nein",
    url: "https://arxiv.org/abs/2510.01474",
    highlight: false,
  },
  {
    name: "Galli et al. (2025)",
    target: "Norm-Extraktion (LLM + Knowledge Graph)",
    domain: "EU-AI-Act-Text (EN)",
    art63: "Nein",
    sme: "Nein",
    url: "https://doi.org/10.1016/j.clsr.2025.106230",
    highlight: false,
  },
  {
    name: "EUROCOMPLY (Ameur et al., 2026)",
    target: "Zero-Touch Agentic Auditing",
    domain: "Enterprise / Telekom (EN)",
    art63: "Nein",
    sme: "Nein",
    url: "https://doi.org/10.1109/mcom.001.2500366",
    highlight: false,
  },
  {
    name: "Finck (2026)",
    target: "Rechtsdogmatisches EU-Reasoning",
    domain: "Rechtsdogmatik (EN)",
    art63: "Teilweise (juristisch)",
    sme: "Nein",
    url: "https://arxiv.org/abs/2606.18158",
    highlight: false,
  },
  {
    name: "AIActEU (dieses Projekt)",
    target: "Use-Case-Klassifikation & 5 Prompt-/Verifier-Strategien",
    domain: "KMU, Controlling & Steuerberatung (DE/EN)",
    art63: "Ja (5 Art.-6(3)-Grenzfälle + Jaccard)",
    sme: "Ja (Cloud & lokal / DSGVO)",
    url: "https://doi.org/10.5281/zenodo.25471316",
    highlight: true,
  },
];

const literatureGroups = [
  {
    category: "Normen, Gesetze & Standards",
    items: [
      {
        cite: "European Parliament & Council (2024)",
        title: "Regulation (EU) 2024/1689 (Artificial Intelligence Act)",
        venue: "Official Journal of the European Union",
        label: "EUR-Lex",
        url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      },
      {
        cite: "NIST (2023)",
        title: "Artificial Intelligence Risk Management Framework (AI RMF 1.0)",
        venue: "NIST AI 100-1",
        label: "10.6028/NIST.AI.100-1",
        url: "https://doi.org/10.6028/NIST.AI.100-1",
      },
      {
        cite: "NIST (2024)",
        title: "AI RMF: Generative Artificial Intelligence Profile",
        venue: "NIST AI 600-1",
        label: "10.6028/NIST.AI.600-1",
        url: "https://doi.org/10.6028/NIST.AI.600-1",
      },
      {
        cite: "ISO/IEC (2023)",
        title: "ISO/IEC 42001:2023 — Information technology — AI management system",
        venue: "International Organization for Standardization",
        label: "Standard",
        url: null,
      },
    ],
  },
  {
    category: "EU AI Act Governance, Risikoklassifizierung & Dokumentation",
    items: [
      {
        cite: "Veale & Zuiderveen Borgesius (2021)",
        title: "Demystifying the Draft EU Artificial Intelligence Act",
        venue: "Computer Law Review International, 22(4), 97–112",
        label: "10.9785/cri-2021-220402",
        url: "https://doi.org/10.9785/cri-2021-220402",
      },
      {
        cite: "Mökander et al. (2022)",
        title: "Conformity Assessments and Post-market Monitoring: Auditing in the Proposed EU AI Regulation",
        venue: "Minds and Machines, 32(2), 241–268",
        label: "10.1007/s11023-021-09577-4",
        url: "https://doi.org/10.1007/s11023-021-09577-4",
      },
      {
        cite: "Laux, Wachter & Mittelstadt (2024)",
        title: "Trustworthy artificial intelligence and the EU AI Act: Conflation of trustworthiness and risk",
        venue: "Regulation & Governance, 18(1), 3–32",
        label: "10.1111/rego.12512",
        url: "https://doi.org/10.1111/rego.12512",
      },
      {
        cite: "Novelli et al. (2024)",
        title: "Taking AI risks seriously: a new assessment model for the AI Act",
        venue: "AI & Society, 39(5), 2493–2497",
        label: "10.1007/s00146-023-01723-z",
        url: "https://doi.org/10.1007/s00146-023-01723-z",
      },
      {
        cite: "Hacker, Engel & Mauer (2023)",
        title: "Regulating ChatGPT and other Large Generative AI Models",
        venue: "ACM FAccT '23, 1112–1123",
        label: "10.1145/3593013.3594067",
        url: "https://doi.org/10.1145/3593013.3594067",
      },
      {
        cite: "Lu et al. (2024)",
        title: "Responsible AI Pattern Catalogue: Best Practices for AI Governance and Engineering",
        venue: "ACM Computing Surveys, 56(7)",
        label: "10.1145/3626234",
        url: "https://doi.org/10.1145/3626234",
      },
      {
        cite: "Mitchell et al. (2019)",
        title: "Model Cards for Model Reporting",
        venue: "ACM FAT* '19, 220–229",
        label: "10.1145/3287560.3287596",
        url: "https://doi.org/10.1145/3287560.3287596",
      },
      {
        cite: "Gebru et al. (2021)",
        title: "Datasheets for Datasets",
        venue: "Communications of the ACM, 64(12), 86–92",
        label: "10.1145/3458723",
        url: "https://doi.org/10.1145/3458723",
      },
    ],
  },
  {
    category: "Legal-NLP Benchmarking & Halluzinationsrisiken",
    items: [
      {
        cite: "Guha et al. (2023)",
        title: "LegalBench: A Collaboratively Built Benchmark for Measuring Legal Reasoning in LLMs",
        venue: "NeurIPS 2023, 36, 44123–44279",
        label: "10.52202/075280-1915",
        url: "https://doi.org/10.52202/075280-1915",
      },
      {
        cite: "Dahl, Magesh, Suzgun & Ho (2024)",
        title: "Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models",
        venue: "Journal of Legal Analysis, 16(1), 64–93",
        label: "10.1093/jla/laae003",
        url: "https://doi.org/10.1093/jla/laae003",
      },
    ],
  },
  {
    category: "Automatisierte EU-AI-Act-Benchmarks & Compliance-Systeme (2024–2026)",
    items: [
      {
        cite: "Guldimann et al. (2024)",
        title: "COMPL-AI Framework: A Technical Interpretation and LLM Benchmarking Suite for the EU Artificial Intelligence Act",
        venue: "arXiv:2410.07959",
        label: "arXiv:2410.07959",
        url: "https://arxiv.org/abs/2410.07959",
      },
      {
        cite: "Marino et al. (2025)",
        title: "AIReg-Bench: Benchmarking Language Models That Assess AI Regulation Compliance",
        venue: "arXiv:2510.01474",
        label: "arXiv:2510.01474",
        url: "https://arxiv.org/abs/2510.01474",
      },
      {
        cite: "Galli, Dal Pont, Sartor & Contissa (2025)",
        title: "Approaching the AI Act... with AI: LLMs and knowledge graphs to extract and analyse obligations",
        venue: "Computer Law & Security Review, 60, 106230",
        label: "10.1016/j.clsr.2025.106230",
        url: "https://doi.org/10.1016/j.clsr.2025.106230",
      },
      {
        cite: "Ameur, Brik & Ksentini (2026)",
        title: "EUROCOMPLY: Enabling Zero-Touch AI Compliance Auditing via LLM-Based Agentic AI",
        venue: "IEEE Communications Magazine, 64(7), 82–88",
        label: "10.1109/mcom.001.2500366",
        url: "https://doi.org/10.1109/mcom.001.2500366",
      },
      {
        cite: "Finck (2026)",
        title: "The Measurement Gap in the Automation of EU Law: Benchmarking Doctrinal Legal Reasoning under the EU AI Act",
        venue: "arXiv:2606.18158",
        label: "arXiv:2606.18158",
        url: "https://arxiv.org/abs/2606.18158",
      },
    ],
  },
  {
    category: "Prompting-Strategien, RAG & Agentic Self-Verification",
    items: [
      {
        cite: "Lewis et al. (2020)",
        title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
        venue: "NeurIPS 2020, 33, 9459–9474",
        label: "arXiv:2005.11401",
        url: "https://arxiv.org/abs/2005.11401",
      },
      {
        cite: "Wei et al. (2022)",
        title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models",
        venue: "NeurIPS 2022, 35, 24824–24837",
        label: "10.52202/068431-1800",
        url: "https://doi.org/10.52202/068431-1800",
      },
      {
        cite: "Yao et al. (2023)",
        title: "ReAct: Synergizing Reasoning and Acting in Language Models",
        venue: "ICLR 2023 / arXiv:2210.03629",
        label: "arXiv:2210.03629",
        url: "https://arxiv.org/abs/2210.03629",
      },
      {
        cite: "Shinn et al. (2023)",
        title: "Reflexion: Language Agents with Verbal Reinforcement Learning",
        venue: "NeurIPS 2023 / arXiv:2303.11366",
        label: "arXiv:2303.11366",
        url: "https://arxiv.org/abs/2303.11366",
      },
      {
        cite: "Madaan et al. (2023)",
        title: "Self-Refine: Iterative Refinement with Self-Feedback",
        venue: "NeurIPS 2023, 36, 46534–46594",
        label: "10.52202/075280-2019",
        url: "https://doi.org/10.52202/075280-2019",
      },
    ],
  },
  {
    category: "Steuerberatung, Controlling & KI-Governance (DACH, 2025–2026)",
    items: [
      {
        cite: "Santelmann (2026)",
        title: "Governance für KI-Agenten: Eine risikobasierte Perspektive für Transparenz und Nachvollziehbarkeit",
        venue: "HMD Praxis der Wirtschaftsinformatik, 63(5), 1286–1300",
        label: "10.1365/s40702-026-01311-x",
        url: "https://doi.org/10.1365/s40702-026-01311-x",
      },
      {
        cite: "Herting, Kühn & Jakobi (2026)",
        title: "Algorithmische Analyse rechtlicher Qualitätskriterien für Art. 13 KI-VO",
        venue: "Datenschutz und Datensicherheit (DuD), 50(5), 283–288",
        label: "10.1007/s11623-026-2249-x",
        url: "https://doi.org/10.1007/s11623-026-2249-x",
      },
      {
        cite: "Bissantz, Mertens & Schrage (2026)",
        title: "Künstliche Intelligenz in der Unternehmenssteuerung",
        venue: "Wirtschaftsinformatik & Management, 1–11",
        label: "10.1365/s35764-026-00619-z",
        url: "https://doi.org/10.1365/s35764-026-00619-z",
      },
      {
        cite: "Ellmann (2026)",
        title: "Verantwortungsvoller KI-Einsatz in der Praxis: Frameworks, Tools und regulatorische Einbettung in 15 Anwendungsfeldern",
        venue: "Informatik Spektrum, 49(4–6), 113–129",
        label: "10.1007/s00287-026-01614-9",
        url: "https://doi.org/10.1007/s00287-026-01614-9",
      },
      {
        cite: "Ulbrich (2026)",
        title: "Wenn KI widerspricht – braucht es noch Partner?",
        venue: "Controlling & Management Review, 70(6), 50–55",
        label: "10.1007/s12176-026-1584-y",
        url: "https://doi.org/10.1007/s12176-026-1584-y",
      },
      {
        cite: "Coester (2025)",
        title: "Die Bedeutung der holistischen Transparenz für die Vertrauenswürdigkeit von KI",
        venue: "Datenschutz und Datensicherheit (DuD), 49(1), 16–20",
        label: "10.1007/s11623-024-2032-9",
        url: "https://doi.org/10.1007/s11623-024-2032-9",
      },
      {
        cite: "Bräutigam & Kirchhoff (2025)",
        title: "KI: Generative Sprachmodelle im Steuerrecht – Konzepte, technologische Entwicklungen und Praxiseinblick",
        venue: "FinanzRundschau (FR), 107(1), 17–23",
        label: "10.9785/fr-2025-1070102",
        url: "https://doi.org/10.9785/fr-2025-1070102",
      },
      {
        cite: "Mellinghoff & Böhner (2025)",
        title: "Auswirkungen der KI-Verordnung der EU (KI-VO) auf die Steuerberatung",
        venue: "DER BETRIEB, 2025(26), 1572–1584",
        label: "WISO / Fachzeitschrift",
        url: null,
      },
      {
        cite: "Leitner & Frenkenberger (2025)",
        title: "ChatGPT und Co. im Finanzbereich: Nutzungsverhalten und Herausforderungen",
        venue: "KoR, 2025(2), 69–75",
        label: "WISO / Fachzeitschrift",
        url: null,
      },
      {
        cite: "Römermann & Gothmann (2025)",
        title: "Zukunft der Steuerberatung – KI zwingt eine gesamte Branche zum Rollenwechsel",
        venue: "DER BETRIEB, 2025(39), 2389–2394",
        label: "WISO / Fachzeitschrift",
        url: null,
      },
    ],
  },
  {
    category: "Eigenes Forschungsartefakt",
    items: [
      {
        cite: "Kahraman (2026)",
        title: "AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance",
        venue: "Zenodo (Version 1.0.1, MIT License)",
        label: "10.5281/zenodo.25471316",
        url: "https://doi.org/10.5281/zenodo.25471316",
      },
    ],
  },
];

const bibtex = `@software{kahraman2026aiacteu,
  author       = {Kahraman, Orhan},
  title        = {{AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance}},
  year         = {2026},
  version      = {1.0.1},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25471316},
  url          = {https://doi.org/10.5281/zenodo.25471316},
  license      = {MIT}
}`;

export default function ForschungPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <p className="mb-3 font-mono text-xs text-muted">
          Angewandte Forschung · EU AI Act (EU 2024/1689) · Version 1.0
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Forschung, Benchmark &amp; Methodik
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          AIActEU untersucht an der Schnittstelle von Betriebswirtschaftslehre (Steuerberatung,
          Unternehmensplanung &amp; Controlling), digitalen Geschäftsmodellen und KI-Regulierung,
          wie agentische LLM-Workflows in KMU und Kanzleien nachvollziehbar, präzise und
          rechtskonform evaluiert werden können.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/AIActEU_Working_Paper_v1.0.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background transition-opacity hover:opacity-85"
          >
            Working Paper (PDF) ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/AIActEU_Research_Expose_v1.0.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            1-Seiten-Exposé (PDF, DE) ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/WORKING_PAPER.md"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Markdown ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/benchmarks/sme_compliance_eval_v1.json"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Dataset JSON (32 Fälle) ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/results/BASELINE_EVAL_REPORT.md"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Baseline Report ↗
          </a>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/references.bib"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-foreground transition-colors hover:bg-surface-hover"
          >
            Literatur (references.bib) ↗
          </a>
          <a
            href="https://doi.org/10.5281/zenodo.25471316"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:bg-surface-hover flex items-center"
          >
            DOI: 10.5281/zenodo.25471316 ↗
          </a>
        </div>
      </header>

      {/* Interactive Benchmark Explorer */}
      <section className="border-b border-border py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Interaktiver Benchmark-Explorer
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Reale Ergebnisse des deterministischen Baseline-Laufs auf dem anonymisierten
            32-Fälle-Datensatz für KMU, Controlling und Steuerberatung (inkl. Art.-6(3)-Ausnahmen).
          </p>
        </div>
        <ResearchBenchmarkExplorer />
      </section>

      {/* Forschungsfragen */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Leitende Forschungsfragen
        </h2>
        <div className="mt-6 space-y-5">
          {[
            {
              code: "RQ1",
              title: "Prozess- & Controlling-Integration",
              text: "Welche wiederkehrenden Analyse-, Planungs- und Compliance-Aufgaben in KMU und Steuer-/Unternehmensberatungen profitieren messbar von agentischen LLM-Workflows unter Wahrung menschlicher Aufsicht (Art. 14)?",
            },
            {
              code: "RQ2",
              title: "Regulatorische Operationalisierung",
              text: "Wie lassen sich Pflichten der Verordnung (EU) 2024/1689 (Art. 5, Anhang III, Art. 27 FRIA, Art. 50, Art. 53) in schlanke, maschinenlesbare Artefakte für KMU ohne eigene Rechtsabteilung übersetzen?",
            },
            {
              code: "RQ3",
              title: "Methodische LLM- & Prompt-Evaluierung",
              text: "Wie schneiden Zero-Shot-, Few-Shot-, Schema-gebundene, quellenverankerte (RAG) und zweistufige agentische Workflows hinsichtlich Accuracy, Macro-F1 und Artikel-Jaccard ab?",
            },
          ].map((rq) => (
            <div key={rq.code} className="grid gap-2 border-t border-border pt-4 sm:grid-cols-[72px_1fr]">
              <span className="font-mono text-xs font-semibold text-foreground">{rq.code}</span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{rq.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{rq.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Abgrenzung & Forschungslücke */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Abgrenzung &amp; Forschungslücke (Stand der Forschung 2024–2026)
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Bestehende EU-AI-Act-Benchmarks adressieren Foundation-Modelle, generisch-englische
          Technikdokumentationen oder Telekom-Infrastrukturen.{" "}
          <strong className="text-foreground">AIActEU</strong> schließt gezielt drei offene Lücken:
          (1) zweisprachige KMU-, Controlling- und Steuerberatungsfälle (DE/EN),
          (2) Überklassifikations- und Zitationspräzision (Art.-6(3)-Grenzfälle + Artikel-Jaccard)
          sowie (3) Wirtschaftlichkeits- und DSGVO-/§-57-StBerG-Vergleich zwischen Cloud-APIs und
          lokalen Open-Weights-Modellen.
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="px-4 py-3 font-medium">Framework / Studie</th>
                <th className="px-4 py-3 font-medium">Evaluationsziel</th>
                <th className="px-4 py-3 font-medium">Domäne &amp; Sprache</th>
                <th className="px-4 py-3 font-medium">Art. 6(3) &amp; Jaccard</th>
                <th className="px-4 py-3 font-medium">KMU / Lokal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {benchmarkComparison.map((row) => (
                <tr
                  key={row.name}
                  className={row.highlight ? "bg-surface-hover/60 font-medium text-foreground" : "text-muted"}
                >
                  <td className="px-4 py-3">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`hover:underline ${row.highlight ? "font-semibold text-foreground" : "text-foreground"}`}
                    >
                      {row.name} ↗
                    </a>
                  </td>
                  <td className="px-4 py-3">{row.target}</td>
                  <td className="px-4 py-3">{row.domain}</td>
                  <td className="px-4 py-3">{row.art63}</td>
                  <td className="px-4 py-3">{row.sme}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Evaluierungs-Rubrik */}
      <section className="border-b border-border py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Evaluierungs-Rubrik
        </h2>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted">
                <th className="px-4 py-3 font-medium">Dimension</th>
                <th className="px-4 py-3 font-medium">Messgröße</th>
                <th className="px-4 py-3 font-medium">Zielwert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rubric.map((row) => (
                <tr key={row.dimension}>
                  <td className="px-4 py-3 font-medium text-foreground">{row.dimension}</td>
                  <td className="px-4 py-3 text-muted">{row.metric}</td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Literatur & Stand der Forschung */}
      <section className="border-b border-border py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Literatur &amp; Stand der Forschung (35 geprüfte Referenzen)
            </h2>
            <p className="mt-1 text-sm text-muted">
              Verifiziert über OpenAlex, Crossref, arXiv, EUR-Lex sowie WISO/IU-Fachdatenbanken (inkl. DACH-Steuerberatung, Controlling &amp; KI-Governance).
            </p>
          </div>
          <a
            href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/references.bib"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            references.bib (BibTeX) ↗
          </a>
        </div>
        <div className="mt-6 space-y-6">
          {literatureGroups.map((group) => (
            <div key={group.category} className="space-y-2.5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
                {group.category}
              </h3>
              <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
                {group.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-foreground">{item.cite}</span>
                      <span className="text-muted"> — {item.title}. </span>
                      <span className="text-xs text-muted">{item.venue}.</span>
                    </div>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-mono text-[11px] font-medium text-foreground underline decoration-border underline-offset-2 hover:decoration-foreground"
                      >
                        {item.label} ↗
                      </a>
                    ) : (
                      <span className="shrink-0 font-mono text-[11px] text-muted">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Akademischer Kontext & Zitieren */}
      <section className="py-12">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Akademischer Kontext &amp; Zitieren
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div className="space-y-1.5 text-sm text-muted">
            <p className="font-semibold text-foreground">Orhan Kahraman</p>
            <p>Bachelorstudent (B.A. Betriebswirtschaftslehre – Steuerberatung, 5. Semester)</p>
            <p>IU Internationale Hochschule</p>
            <p>
              <a
                href="mailto:orhan.kahraman@iu-study.org"
                className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                orhan.kahraman@iu-study.org
              </a>
            </p>
            <p>
              <a
                href="https://orcid.org/0009-0004-6323-3562"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                ORCID: 0009-0004-6323-3562 ↗
              </a>
              <span className="mx-2 text-muted">·</span>
              <a
                href="https://www.researchgate.net/profile/Orhan-Kahraman-2"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                ResearchGate ↗
              </a>
            </p>
            <p>
              <a
                href="https://doi.org/10.5281/zenodo.25471316"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
              >
                Zenodo DOI: 10.5281/zenodo.25471316 ↗
              </a>
              <span className="ml-2 font-mono text-[11px] text-muted">
                (Alle Versionen:{" "}
                <a
                  href="https://doi.org/10.5281/zenodo.25471315"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-border underline-offset-2 hover:text-foreground"
                >
                  10.5281/zenodo.25471315
                </a>
                )
              </span>
            </p>
          </div>
          <div className="space-y-2 text-sm text-muted">
            <p className="font-medium text-foreground">Offene Artefakte (MIT-Lizenz)</p>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/WORKING_PAPER.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  Working Paper v1.0 ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.researchgate.net/publication/419630584_Operationalizing_the_EU_AI_Act_Regulation_EU_20241689_in_SMEs_and_Tax_Advisory_Practices_A_Deterministic_Baseline_and_Evaluation_Framework_for_Agentic_LLM_Workflows"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  Working Paper Preprint (ResearchGate) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/AIActEU_Research_Expose_v1.0.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  1-Seiten-Exposé (PDF, DE) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/CITATION.cff"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  CITATION.cff (CFF v1.2.0) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/RESEARCH_METHODOLOGY.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  RESEARCH_METHODOLOGY.md ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/OrhanHero/AIActEU/blob/GoogleAntigravityIDE/docs/references.bib"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  Literaturverzeichnis (references.bib) ↗
                </a>
              </li>
              <li>
                <Link href="/audit" className="hover:text-foreground hover:underline">
                  Interaktiver Risiko-Klassifikator →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <pre className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-relaxed text-muted">
          {bibtex}
        </pre>
      </section>
    </div>
  );
}
