"use client";

import { useState } from "react";
import Link from "next/link";
import { ArtificialAnalysisBenchmarkCard } from "./ArtificialAnalysisBenchmarkCard";

type KiTab = "indices" | "evals" | "economics" | "trends";

export function KiAnalyseTabs() {
  const [activeTab, setActiveTab] = useState<KiTab>("indices");

  const tabs: { id: KiTab; label: string }[] = [
    { id: "indices", label: "Indizes & Modalitäten" },
    { id: "evals", label: "Evaluationen & Agenten" },
    { id: "economics", label: "Kosten, Latenz & Anbieter" },
    { id: "trends", label: "Openness & KI-Trends" },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div
        role="tablist"
        aria-label="Analyse-Kategorien"
        className="flex flex-wrap gap-2 border-b border-border pb-3"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background font-semibold"
                  : "border-border bg-surface text-muted hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "indices" && (
        <div className="flex flex-col gap-12">
          <section>
            <div className="mb-5 border-b border-border pb-3">
              <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                Intelligence Index v5.0
              </h2>
              <p className="mt-1 text-xs text-muted">
                Gesamtleistung, Kategorie-Profile und Kosten-Effizienz (60 % Private Holdout Tasks)
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="intelligence-tabs"
                title="Intelligence Index – Übersicht"
                description="Führende KI-Modelle nach Intelligenz-Score aus unabhängigen Evaluationen (v5.0). Inkl. Open-Weights-Kennzeichnung und Kosten pro Aufgabe."
                hashLink="https://artificialanalysis.ai/de#intelligence-tabs"
                badge="v5.0"
              />
              <ArtificialAnalysisBenchmarkCard
                id="intelligence-category-tabs"
                title="Intelligenz nach Kategorie"
                description="Vergleich der Modelle nach spezifischen Fähigkeitskategorien: Coding, Reasoning, Wissenschaft und Mathematik."
                hashLink="https://artificialanalysis.ai/de#intelligence-category-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="intelligence-efficiency-tabs"
                title="Intelligenz-Effizienz"
                description="Verhältnis von Intelligence Index zu Kosten pro Task – welche Modelle liefern die beste Qualität pro investiertem Dollar?"
                hashLink="https://artificialanalysis.ai/de#intelligence-efficiency-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="intelligence-comparison-tabs"
                title="Modell-Vergleich"
                description="Head-to-Head Vergleich beliebiger Modellpaare über alle Benchmark-Dimensionen hinweg."
                hashLink="https://artificialanalysis.ai/de#intelligence-comparison-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="frontier-over-time"
                title="Intelligenz über Zeit"
                description="Zeitverlauf der Intelligence-Scores von Frontier-Sprachmodellen – Entwicklung der KI-Leistungskurve."
                hashLink="https://artificialanalysis.ai/de#intelligenz-von-frontier-sprachmodellen-im-zeitverlauf"
              />
            </div>
          </section>

          <section>
            <div className="mb-5 border-b border-border pb-3">
              <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                Coding, Bild, Video &amp; Sprache
              </h2>
              <p className="mt-1 text-xs text-muted">
                Spezialisierte Bestenlisten für Programmieragenten, Image/Video Arena und Speech-to-Speech
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="coding-agents-tabs"
                title="Coding Agent Bestenliste"
                description="Vergleich von KI-Coding-Agents nach Erfolgsrate, Ausführungszeit und Kosten bei echten Software-Entwicklungsaufgaben."
                hashLink="https://artificialanalysis.ai/de#coding-agents-tabs"
                badge="Coding"
              />
              <ArtificialAnalysisBenchmarkCard
                id="coding-agent-index-detail"
                title="Coding Agent Index (Methodik)"
                description="Vollständige Bestenliste des Coding Agent Index – inkl. Harness-Vergleich (Codex, SWE-Bench)."
                hashLink="https://artificialanalysis.ai/de/agents/coding-agents"
                badge="Index"
              />
              <ArtificialAnalysisBenchmarkCard
                id="media-leaderboards-tabs"
                title="Bild &amp; Video Bestenlisten"
                description="Ranglisten der besten Text-to-Image- und Text-to-Video-Modelle mit 95%-Konfidenzintervallen."
                hashLink="https://artificialanalysis.ai/de#media-leaderboards-tabs"
                badge="Arena"
              />
              <ArtificialAnalysisBenchmarkCard
                id="image-arena"
                title="Image Arena Leaderboard"
                description="Vollständige Bestenliste der Bildgenerierungsmodelle nach menschlicher Präferenz."
                hashLink="https://artificialanalysis.ai/image/leaderboard/text-to-image"
                badge="Text→Image"
              />
              <ArtificialAnalysisBenchmarkCard
                id="speech-leaderboards-tabs"
                title="Sprach-Bestenlisten (TTS/STT)"
                description="Führende Modelle aus der Text-to-Speech Arena sowie Speech-to-Text Evaluationen mit Elo-Scores."
                hashLink="https://artificialanalysis.ai/de#speech-leaderboards-tabs"
                badge="TTS / STT"
              />
              <ArtificialAnalysisBenchmarkCard
                id="speech-to-speech-index"
                title="Speech-to-Speech Index"
                description="Big Bench Audio, Full Duplex Bench und 𝜏-Voice für native Speech-to-Speech Modellqualität."
                hashLink="https://artificialanalysis.ai/de/text-to-speech/leaderboard/provider-voice"
                badge="Speech"
                isNew
              />
            </div>
          </section>
        </div>
      )}

      {activeTab === "evals" && (
        <div className="flex flex-col gap-12">
          <section>
            <div className="mb-5 border-b border-border pb-3">
              <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                Fähigkeitsindizes &amp; Agenten
              </h2>
              <p className="mt-1 text-xs text-muted">
                Werkzeugnutzung, Wissensarbeit und Halluzinations-Resistenz
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="artificial-analysis-agentic-index"
                title="Agentic Index"
                description="Bewertet Modelle in komplexen agentischen Aufgaben – von Werkzeugnutzung bis zu Multi-Step-Reasoning."
                hashLink="https://artificialanalysis.ai/de#artificial-analysis-agentic-index"
                badge="Agentic"
              />
              <ArtificialAnalysisBenchmarkCard
                id="aa-briefcase-tabs"
                title="AA-Briefcase"
                description="Frontier Knowledge Work – Modelle werden auf reale Wissensarbeitsaufgaben von Branchenexperten getestet."
                hashLink="https://artificialanalysis.ai/de#aa-briefcase-tabs"
                badge="Knowledge"
                isNew
              />
              <ArtificialAnalysisBenchmarkCard
                id="omniscience-tabs"
                title="AA-Omniscience"
                description="Wissensbreite und Non-Hallucination Rate – misst faktisches Wissen und Verlässlichkeit."
                hashLink="https://artificialanalysis.ai/de#omniscience-tabs"
              />
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                  Einzel-Evaluationen
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Wissenschaftliche, finanzielle und Langkontext-Benchmarks im Detail
                </p>
              </div>
              <Link
                href="https://artificialanalysis.ai/evaluations"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden font-mono text-xs font-semibold text-primary hover:underline sm:inline-flex"
              >
                Alle Evaluationen ↗
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="gdpval-aa"
                title="GDPval-AA v2"
                description="Agentische Real-World-Arbeitsaufgaben – misst wirtschaftlich verwertbare Aufgabenlösung (Elo-basiert)."
                hashLink="https://artificialanalysis.ai/de#gdpval-aa-v2-leaderboard"
                badge="Agentic"
              />
              <ArtificialAnalysisBenchmarkCard
                id="tau3-banking"
                title="𝜏³-Banking"
                description="Agentisches Tool-Use in der Finanzbranche auf Basis des Tau2-Bench-v1.0.1-Datasets."
                hashLink="https://artificialanalysis.ai/evaluations/tau3-banking"
              />
              <ArtificialAnalysisBenchmarkCard
                id="terminal-bench"
                title="Terminal-Bench v2.1"
                description="Agentisches Coding und Kommandozeilen-Nutzung in produktiven Umgebungen."
                hashLink="https://artificialanalysis.ai/evaluations/terminalbench-v2-1"
              />
              <ArtificialAnalysisBenchmarkCard
                id="scicode"
                title="SciCode"
                description="Wissenschaftliches Coding – komplexe Programmieraufgaben aus der Forschung."
                hashLink="https://artificialanalysis.ai/evaluations/scicode"
              />
              <ArtificialAnalysisBenchmarkCard
                id="hle"
                title="Humanity's Last Exam"
                description="Anspruchsvoller akademischer Benchmark mit Expertenfragen aus allen Wissensgebieten."
                hashLink="https://artificialanalysis.ai/evaluations/humanitys-last-exam"
                badge="HLE"
              />
              <ArtificialAnalysisBenchmarkCard
                id="gpqa-diamond"
                title="GPQA Diamond"
                description="Graduate-Level Google-Proof Q&A in Biologie, Chemie und Physik."
                hashLink="https://artificialanalysis.ai/evaluations/gpqa-diamond"
                badge="Science"
              />
              <ArtificialAnalysisBenchmarkCard
                id="aa-lcr"
                title="AA-LCR"
                description="Long Context Reasoning – Verständnis und Schlussfolgern über sehr lange Dokumente."
                hashLink="https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning"
              />
            </div>
          </section>
        </div>
      )}

      {activeTab === "economics" && (
        <div className="flex flex-col gap-12">
          <section>
            <div className="mb-5 border-b border-border pb-3">
              <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                Endpoint Accuracy &amp; Anbieter-Vergleich
              </h2>
              <p className="mt-1 text-xs text-muted">
                Qualitätstreue serverloser API-Endpunkte, Latenz und Token-Ökonomie
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="endpoint-accuracy-index"
                title="Endpoint Accuracy Index"
                description="Misst, wie viel der ursprünglichen Modellqualität jeder API-Endpunkt tatsächlich liefert."
                hashLink="https://artificialanalysis.ai/de#endpoint-accuracy-index-gpt-oss-120b-high"
                badge="Accuracy"
                isNew
              />
              <ArtificialAnalysisBenchmarkCard
                id="output-speed-vs-price"
                title="Ausgabegeschwindigkeit vs. Preis"
                description="Vergleich von Token-Output-Geschwindigkeit gegen Preis über alle Anbieter-Endpunkte."
                hashLink="https://artificialanalysis.ai/de#output-speed-vs-price-gpt-oss-120b-high"
              />
              <ArtificialAnalysisBenchmarkCard
                id="cache-preise"
                title="Cache &amp; Preisstruktur"
                description="Cache-Hit-Preise, Input- und Output-Kosten für Hochvolumen-Anwendungen."
                hashLink="https://artificialanalysis.ai/de#preise-cache-treffer-eingabe-und-ausgabe-gpt-oss-120b-high"
              />
              <ArtificialAnalysisBenchmarkCard
                id="cost-tabs"
                title="Kosten pro Aufgabe"
                description="Gewichtete Durchschnittskosten pro Intelligence Index Task inkl. Reasoning-Token."
                hashLink="https://artificialanalysis.ai/de#cost-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="speed-tabs"
                title="Ausgabegeschwindigkeit &amp; TTFT"
                description="Tokens/Sekunde und Time-to-First-Token über alle API-Anbieter hinweg."
                hashLink="https://artificialanalysis.ai/de#speed-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="providers-tabs"
                title="Anbieter-Bestenliste"
                description="OpenAI, Anthropic, Google, Mistral, Together AI, Groq und Fireworks nach Latenz, Preis und Verfügbarkeit."
                hashLink="https://artificialanalysis.ai/de#providers-tabs"
              />
            </div>
          </section>
        </div>
      )}

      {activeTab === "trends" && (
        <div className="flex flex-col gap-12">
          <section>
            <div className="mb-5 border-b border-border pb-3">
              <h2 className="font-serif-heading text-2xl font-bold tracking-tight text-foreground">
                Openness Index &amp; Makro-Trends
              </h2>
              <p className="mt-1 text-xs text-muted">
                Open-Weight-Offenheit, globale Herkunft und Infrastruktur-Investitionen
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ArtificialAnalysisBenchmarkCard
                id="openness-tabs"
                title="Openness Index Bestenliste"
                description="Rangliste nach Offenheits-Score: Verfügbarkeit der Gewichte, Dokumentation und Lizenzierung."
                hashLink="https://artificialanalysis.ai/de#openness-tabs"
              />
              <ArtificialAnalysisBenchmarkCard
                id="openness-vs-intelligence"
                title="Openness vs. Intelligence"
                description="Vergleich zwischen Open-Source-Modellen und proprietären Frontier-Systemen."
                hashLink="https://artificialanalysis.ai/de#artificial-analysis-openness-index-vs-artificial-analysis-intelligence-index"
              />
              <ArtificialAnalysisBenchmarkCard
                id="trends-frontier"
                title="Frontier Intelligence über Zeit"
                description="Historische Zeitreihe der Intelligenz-Scores seit GPT-4."
                hashLink="https://artificialanalysis.ai/de/trends#frontier-language-model-intelligence-over-time"
              />
              <ArtificialAnalysisBenchmarkCard
                id="trends-capex"
                title="Investitionsausgaben Big Tech"
                description="CapEx von Microsoft, Google, Amazon und Meta in KI-Infrastruktur im Zeitverlauf."
                hashLink="https://artificialanalysis.ai/de/trends#investitionsausgaben-groer-technologieunternehmen-im-zeitverlauf"
              />
              <ArtificialAnalysisBenchmarkCard
                id="trends-by-country"
                title="Frontier-Modelle nach Land"
                description="USA, China und Europa im internationalen Leistungsvergleich."
                hashLink="https://artificialanalysis.ai/de/trends#intelligenz-von-frontier-sprachmodellen-nach-land-im-zeitverlauf"
              />
              <ArtificialAnalysisBenchmarkCard
                id="trends-training-tokens"
                title="Trainings-Tokens nach Modell"
                description="Vergleich der Trainingstoken-Mengen und Skalierungsgesetze."
                hashLink="https://artificialanalysis.ai/de/trends#trainingstokens-nach-modell"
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
