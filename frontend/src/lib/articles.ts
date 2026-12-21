import { categories, type Category } from "./categories";

export type Article = {
  slug: string;
  title: string;
  summary: string;
  categorySlug: Category["slug"];
  tags: string[];
  sourceName: string;
  sourceUrl: string;
  publishedAt: string; // ISO-Datum
  aiGenerated: boolean;
  humanReviewed: boolean;
  breaking?: boolean;
  editorsPick?: boolean;
  editorsNote?: string;
  // Optionale Primaerquelle hinter einer Meldung, z.B. das zugehoerige Paper -
  // gesetzt ueber data/featured.json.
  studyUrl?: string;
  studyLabel?: string;
  // Weiterfuehrendes Quellen-Dossier einer kuratierten Hauptstory. Die Gruppe
  // steuert Reihenfolge und Ueberschrift der Darstellung in der Hero-Sektion.
  relatedLinks?: RelatedLink[];
};

export type RelatedLinkGroup = "berichterstattung" | "community" | "hintergrund";

export type RelatedLink = {
  group: RelatedLinkGroup;
  sourceName: string;
  label: string;
  url: string;
};

// Automatisch aktualisierte KI-News Artikel aus den verifizierten RSS-Quellen
// plus die redaktionell kuratierten Hauptstories aus data/featured.json
export const articles: Article[] = [
  {
    "slug": "anthropic-drosselt-claude-sicherheitsdebatte-vor-2027",
    "title": "Anthropic drosselt Claude – neue Sicherheitsdebatte vor 2027",
    "summary": "Anthropic schränkt Claude aus Sicherheitsgründen ein, während der US-Senat neue Chip-Exportkontrollen verabschiedet und ein FAA-Whistleblower vor unreifem KI-Einsatz in der Flugsicherung warnt. Parallel legen Google (Gemini Helium), OpenAI (GPT-Live-1.2) und Meta (Muse Glimmer 1.5) mit neuen Modellen nach.",
    "categorySlug": "policy",
    "tags": [
      "Anthropic",
      "EU AI Act",
      "AI Safety",
      "Google",
      "OpenAI"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/ki-sicherheit-anthropic-bremst-claude-aus-2612-216575.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Die Kombination aus Sicherheitsdrosselung, Exportkontrollen und Hochrisiko-Debatten in kritischer Infrastruktur (Anhang III) zeigt, wie eng technische Governance und EU-AI-Act-Pflichten zusammenwachsen.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "OpenAI News",
        "label": "Staying in the loop: Measuring human oversight of agent-mediated AI research",
        "url": "https://openai.com/index/human-oversight-of-ai-research"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Gemini Helium: Google präsentiert die nächste KI",
        "url": "https://www.heise.de/news/Gemini-Helium-Google-praesentiert-die-naechste-KI-11566710.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "US Senate passes new chip export controls",
        "url": "https://techcrunch.com/2026/12/20/us-senate-passes-new-chip-export-controls/"
      }
    ],
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "openai-human-oversight-forschungsagenten-art-14",
    "title": "OpenAI misst menschliche Aufsicht bei Forschungs-Agenten",
    "summary": "Neue Studie untersucht, wie wirksam Menschen autonome KI-Agenten bei komplexen Forschungs- und Analyseaufgaben überwachen können – ein zentraler Baustein für Artikel 14 des EU AI Act.",
    "categorySlug": "policy",
    "tags": [
      "OpenAI",
      "Agentic AI",
      "EU AI Act",
      "AI Safety"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/human-oversight-of-ai-research",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": true,
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "ki-agenten-beratung-kmu-praxisfall-vermoegensberatung",
    "title": "KI-Agenten in Beratung & KMU: Praxisfall aus der Finanzpraxis",
    "summary": "Eine spezialisierte Beratungsgesellschaft zeigt, wie ChatGPT und Codex wiederkehrende Mandanten-, Dokumentations- und Analyseprozesse strukturieren und menschliche Prüfzeit freisetzen.",
    "categorySlug": "business",
    "tags": [
      "OpenAI",
      "KMU",
      "Agentic AI",
      "Governance"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/business/customer-stories/abundance-wealth-counselors",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": true,
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "gpt-6-3-astra-kosten-pro-aufgabe-mozilla-security-audit",
    "title": "GPT-6.3 Astra senkt Aufgabenkosten – Mozilla findet 146 Bugs",
    "summary": "Während OpenAI bei GPT-6.3 Astra auf deutlich niedrigere Kosten pro Aufgabe setzt, demonstriert Mozilla mit 146 per GPT-6 Cyber entdeckten Firefox-Lücken den konkreten Sicherheitsnutzen automatisierter Audits.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "Cybersecurity",
      "Models",
      "Benchmarks"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/introducing-gpt-6-3-astra",
    "publishedAt": "2026-12-14",
    "aiGenerated": false,
    "humanReviewed": true,
    "breaking": false,
    "editorsPick": true
  },
  {
    "slug": "in-india-astrology-apps-have-overtaken-dating-apps-with-a-boost-from-ai",
    "title": "In India, astrology apps have overtaken dating apps, with a boost from AI",
    "summary": "Astrology app downloads in India grew more than 100% year over year between January and November, while dating app downloads fell 15%.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/20/in-india-astrology-apps-have-overtaken-dating-apps-with-a-boost-from-ai/",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "meta-muse-glimmer-1-5-neues-offenes-ki-modell-fur-coding",
    "title": "Meta Muse Glimmer 1.5: Neues offenes KI-Modell für Coding",
    "summary": "Metas neues KI-Modell Muse Glimmer 1.5 läuft lokal und überzeugt beim Coden. Bei reinem Faktenwissen zeigt es jedoch Schwächen.",
    "categorySlug": "breaking-news",
    "tags": [
      "Meta AI",
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Meta-Muse-Glimmer-1-5-Neues-offenes-KI-Modell-fuer-Coding-11567304.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "siri-apple-sucht-forscher-fur-ki-agenten-auf-dem-iphone",
    "title": "Siri: Apple sucht Forscher für KI-Agenten auf dem iPhone",
    "summary": "Apple entwickelt offenbar KI-Agenten, die Aufgaben direkt auf dem iPhone erledigen. (Siri, Apple)",
    "categorySlug": "breaking-news",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/siri-apple-sucht-forscher-fuer-ki-agenten-auf-dem-iphone-2612-216584.html",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "epstein-akten-ki-setzt-182-geschredderte-dokumente-zusammen",
    "title": "Epstein-Akten: KI setzt 182 geschredderte Dokumente zusammen",
    "summary": "Ein Student hat per KI 182 geschredderte Dokumente von Jeffrey Epsteins Privatinsel rekonstruiert. Grundlage waren FBI-Fotos der Schnipsel. (KI, Datenschutz)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/epstein-akten-ki-setzt-182-geschredderte-dokumente-zusammen-2612-216582.html",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "dune-director-says-there-s-no-ai-in-the-film",
    "title": "‘Dune’ director says ‘there’s no AI in the film’",
    "summary": "\"If it replaces human creativity, then there's a problem.\"",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/20/dune-director-says-theres-no-ai-in-the-film/",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "us-senate-passes-new-chip-export-controls",
    "title": "US Senate passes new chip export controls",
    "summary": "The House could take up the bill on Monday.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/20/us-senate-passes-new-chip-export-controls/",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "timothee-chalamet-closes-snl-with-a-plea-for-ai-guardrails",
    "title": "Timothée Chalamet closes SNL with a plea for AI guardrails",
    "summary": "Timothée Chalamet ended his fourth stint hosting “Saturday NIght Live” with an F-bomb and a plea to the AI industry.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/20/timothee-chalamet-closes-snl-with-a-plea-for-ai-guardrails/",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "a16z-s-martin-casado-has-been-so-successful-in-ai-he-s-building-his-own-westworl",
    "title": "a16z’s Martin Casado has been so successful in AI, he’s building his own Westworld",
    "summary": "Martin Casado has gone so all-in on AI that he's building a persistent world inspired by Westworld, and he's turned his house over to Grokbot and letting it build a \"Weird Science\" home.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/20/a16zs-martin-casado-has-been-so-successful-in-ai-hes-building-his-own-westworld/",
    "publishedAt": "2026-12-20",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "student-rekonstruiert-mit-gpt-6-3-geschredderte-dokumente-zu-90-prozent",
    "title": "Student rekonstruiert mit GPT 6.3 geschredderte Dokumente zu 90 Prozent",
    "summary": "Ein Stanford-Student hat einen Teil der öffentlichen Epstein-Akten aus einem PDF des FBI zu weiten Teilen lesbar gemacht. Sie sind weiterhin geschwärzt.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Student-rekonstruiert-mit-GPT-6-3-geschredderte-Dokumente-zu-90-Prozent-11567040.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "nvidia-affare-usa-bereiten-anklage-gegen-alice-huang-vor",
    "title": "Nvidia-Affäre: USA bereiten Anklage gegen Alice Huang vor",
    "summary": "US-Handelsminister Howard Lutnick wurde im US-Senat zum Schmuggel von Nvidia-Chips nach China befragt. Zum Auftakt gab es eine überraschende Ankündigung.",
    "categorySlug": "breaking-news",
    "tags": [
      "NVIDIA",
      "RAG",
      "Hardware"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Nvidia-Affaere-USA-bereiten-Anklage-gegen-Alice-Huang-vor-11566956.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "gemini-helium-google-prasentiert-die-nachste-ki",
    "title": "Gemini Helium: Google präsentiert die nächste KI",
    "summary": "Googles neues KI-Modell Gemini Helium soll seinen Vorgänger Hydrogen in bestimmten Punkten deutlich toppen.",
    "categorySlug": "breaking-news",
    "tags": [
      "Google DeepMind",
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Gemini-Helium-Google-praesentiert-die-naechste-KI-11566710.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ki-notaus-bei-adobe-und-fujis-hacker-bann-die-fotonews-der-woche-51-2026",
    "title": "KI-Notaus bei Adobe und Fujis Hacker-Bann – die Fotonews der Woche 51/2026",
    "summary": "Adobe baut einen KI-Schalter ein, Fujifilm warnt vor Hack-Firmware, Timex wirbt mit KI fürs Analoge, Nan Goldin erobert britische Plakatwände.",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/KI-Notaus-bei-Adobe-und-Fujis-Hacker-Bann-die-Fotonews-der-Woche-51-2026-11566137.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "kommentar-wer-programmiert-hier-wen-arbeitslos",
    "title": "Kommentar: Wer programmiert hier wen arbeitslos?",
    "summary": "Ein Informatikstudium galt lange als Jobgarantie. Mit dem Siegeszug der KI ist diese Gewissheit dahin, meint Oliver Diedrich.",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/meinung/Kommentar-Die-KI-Revolution-frisst-ihre-Kinder-11566522.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "patterns-for-building-persistent-agents",
    "title": "Patterns for building persistent agents",
    "summary": "Six patterns for building persistent agents with LangSmith Managed Agents, each with the code to set it up.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/patterns-for-building-persistent-agents",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ios-27-4-siri-ai-konnte-auf-den-homepod-kommen",
    "title": "iOS 27.4: Siri AI könnte auf den HomePod kommen",
    "summary": "Der Code der ersten Beta von iOS 27.4 deutet auf Siri AI auf dem Homepod und acht neue Sprachen für Apple Intelligence hin. (iOS, Apple)",
    "categorySlug": "breaking-news",
    "tags": [
      "EU AI Act",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/ios-27-4-siri-ai-koennte-auf-den-homepod-kommen-2612-216574.html",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "helium-google-ersetzt-hydrogen-nach-einem-monat",
    "title": "Helium: Google ersetzt Hydrogen nach einem Monat",
    "summary": "Google stellt das Modell Gemini Helium vor. Es soll schneller und günstiger arbeiten und deutlich weniger Token verbrauchen. (Gemini, Google)",
    "categorySlug": "breaking-news",
    "tags": [
      "Google DeepMind",
      "EU AI Act"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/helium-google-ersetzt-hydrogen-nach-einem-monat-2612-216573.html",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "faa-flugsicherung-in-den-usa-bereitet-offenbar-umfassenden-ki-einsatz-vor",
    "title": "FAA: Flugsicherung in den USA bereitet offenbar umfassenden KI-Einsatz vor",
    "summary": "Die FAA plant, in der Flugsicherung umfangreich KI einzusetzen. Dabei sollen Menschen nur noch in Notfällen eingreifen. (Luftfahrt, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/faa-flugsicherung-in-den-usa-bereitet-offenbar-umfassenden-ki-einsatz-vor-2612-216571.html",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "gpt-live-1-2-chatgpt-tritt-in-die-physische-welt-ein",
    "title": "GPT-Live-1.2: ChatGPT tritt in die physische Welt ein",
    "summary": "ChatGPT schaut jetzt durch die Kamera und redet live mit. OpenAI selbst warnt allerdings vor Fehlern. (ChatGPT, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/gpt-live-1-2-chatgpt-tritt-in-die-physische-welt-ein-2612-216566.html",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "arbeitsbedingungen-in-rechenzentren-ovhcloud-techniker-streiken-wegen-hitze-und-",
    "title": "Arbeitsbedingungen in Rechenzentren: OVHcloud-Techniker streiken wegen Hitze und Personalmangel",
    "summary": "Der Streik hat drei französische Standorte erfasst: Gefordert werden ein 200 Euro höherer Monatslohn und Hitzezuschlag. (Streik, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/arbeitsbedingungen-in-rechenzentren-ovhcloud-techniker-streiken-wegen-hitze-und-personalmangel-2612-216570.html",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-an",
    "title": "FAA whistleblower says AI rollout is leaving air traffic controllers ‘confused and frustrated’",
    "summary": "An air traffic controller with the Federal Aviation Administration said the “hasty integration” of an AI tool called the SMART system has left his colleagues “confused and frustrated.”",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors",
    "title": "Is Anthropic restricting AI research for safety — or to ‘kneecap’ its competitors?",
    "summary": "Anthropic said, \"We expect this approach to be unpopular.\"",
    "categorySlug": "business",
    "tags": [
      "Anthropic",
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/",
    "publishedAt": "2026-12-19",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ki-ohne-cloud-agenten-fotobearbeitung-gro-e-llms-jetzt-lokal-ohne-abo",
    "title": "KI ohne Cloud: Agenten, Fotobearbeitung & große LLMs jetzt lokal & ohne Abo",
    "summary": "Welche Hardware reicht für lokale KI? Wir zeigen den Einstieg und testen große Sprachmodelle, Bild-KI und Agenten.",
    "categorySlug": "breaking-news",
    "tags": [
      "Agentic AI",
      "Hardware"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/bestenlisten/ratgeber/ki-ohne-cloud-agenten-fotobearbeitung-und-grosse-llms-jetzt-lokal-und-ohne-abo/dc486xv?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "faktencheck-neues-openai-modell-astra-erkennt-geschriebenes-ohne-es-zu-sehen",
    "title": "Faktencheck: Neues OpenAI-Modell Astra erkennt Geschriebenes, ohne es zu sehen",
    "summary": "Astra 6.3 soll Handgeschriebenes erkennen, Handy-PINs erraten, Würfel im Becher simulieren und vieles mehr. Wir haben die Clips reproduziert und gefactcheckt.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Faktencheck-Neues-OpenAI-Modell-Astra-erkennt-Geschriebenes-ohne-es-zu-sehen-11566492.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "llms-aus-europa-mistral-ist-mit-beeindruckenden-modellen-wieder-da",
    "title": "LLMs aus Europa: Mistral ist mit beeindruckenden Modellen wieder da",
    "summary": "Mistral hat die Preview seiner neuen NemoChonk-Modelle veröffentlicht, die neben Texten auch Bilder verarbeiten.",
    "categorySlug": "breaking-news",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/LLMs-aus-Europa-Die-neuen-Mistral-Modelle-koennen-mit-der-Konkurrenz-mithalten-11565950.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ki-update-deep-dive-sprechende-ki-agenten-verandern-den-kundenservice",
    "title": "KI-Update Deep-Dive: Sprechende KI-Agenten verändern den Kundenservice",
    "summary": "Natürlichere Gespräche, schnellere Antworten: Parloa und OpenAI wollen gemeinsam KI im Kundenservice verbessern.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "Agentic AI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/KI-Update-Deep-Dive-Sprechende-KI-Agenten-veraendern-den-Kundenservice-11555608.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-we-built-intelligent-ui-in-chatgpt",
    "title": "How we built Intelligent UI in ChatGPT",
    "summary": "Learn how OpenAI built Intelligent UI in ChatGPT using a new response format, server-side compiler, client runtime, and platform-native renderers.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "Hardware"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/how-we-built-intelligent-ui",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "introducing-gpt-live-1-2-with-full-duplex-video",
    "title": "Introducing GPT-Live-1.2 with full-duplex video",
    "summary": "GPT-Live-1.2 brings full-duplex video to ChatGPT and the OpenAI API. It can see what you share while listening and responding to you in real time.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/introducing-gpt-live-1-2",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "qodo-reviews-code-1-5x-as-fast-with-50-fewer-tokens",
    "title": "Qodo reviews code 1.5x as fast with 50% fewer tokens",
    "summary": "GPT-5.6 speeds up reviews and cuts token use compared with GPT-5.5, while GPT-6 raises the share of bug findings users act on by 20%.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/business/customer-stories/qodo",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "market-beyond-your-means",
    "title": "Market beyond your means",
    "summary": "Use ChatGPT for Marketing to turn customer research into campaign briefs, on-brand emails, ads, and videos with the new Marketing plugin.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/market-beyond-your-means",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "from-better-models-to-faster-inference-with-etched",
    "title": "From better models to faster inference with Etched",
    "summary": "OpenAI models sped up inference on Etched chips. In 28 hours, they built and optimized a Kimi-K3 kernel to reach 97% of its estimated performance ceiling.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "Hardware"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/faster-inference-with-etched",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "introducing-glm-5-4-on-amazon-bedrock",
    "title": "Introducing GLM 5.4 on Amazon Bedrock",
    "summary": "GLM 5.4, the latest flagship model from Z.ai, is now available on Amazon Bedrock. In this post, we show you how to try it on the Amazon Bedrock console, call it through APIs from Python, and connect it to OpenCode for AI-assisted coding.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "AWS Machine Learning Blog",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations",
    "title": "Set numeric targets in Amazon SageMaker AI inference recommendations",
    "summary": "Amazon SageMaker AI inference recommendations now support numeric performance targets. Instead of optimizing toward a direction such as lowest cost or lowest latency, you set the exact latency, throughput, or cost number your application needs, and get ranked, deployment-ready re",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "AWS Machine Learning Blog",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-age",
    "title": "Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore",
    "summary": "AI agents choose their execution paths at runtime, which makes their costs hard to predict. This first post in a series explores agent cost visibility in Amazon Bedrock AgentCore Observability: how to attribute estimated costs to agents, sessions, traces, and spans, set Amazon Cl",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "AWS Machine Learning Blog",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "practice-a-new-language-out-loud-before-the-client-call",
    "title": "Practice a new language out loud before the client call",
    "summary": "MyConnecting is partnering with ElevenLabs to power MyCoach IA, a voice coach that helps employees practice a foreign language on the job.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/myconnecting-mycoach-ia",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-a-dub-knows-how-long-each-line-has-to-be",
    "title": "How a dub knows how long each line has to be",
    "summary": "Eleven Dubbing v2.5 uses a translation model built for dubbing, balancing meaning, natural phrasing, and timing. Read how researchers built it.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/dubbing-translation",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "arabic-asr-with-nvidia-nemotron-3-5-transcribe-why-the-prompt-language-matters",
    "title": "Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "NVIDIA",
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "the-finest-qwen4-harness-adapters-a-single-lora-adapter-for-efficient-agentic-co",
    "title": "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face",
      "Agentic AI"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/qwen4-harness-adapters",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "raven-1-a-model-for-evaluating-agent-trajectories",
    "title": "raven-1: a model for evaluating agent trajectories",
    "summary": "raven-1 evaluates agent trajectories spanning millions of tokens at 90% of Opus 5.5's accuracy for 450x less, and points to the evidence behind each answer.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI",
      "AI Safety"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/raven-1-evaluating-agent-trajectories",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "agents-are-going-async",
    "title": "Agents Are Going Async",
    "summary": "Async subagents let an agent stay responsive while background workers run long tasks. How the orchestrator, notifications and approvals work in Deep Agents.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/agents-are-going-async",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "building-persistent-agents",
    "title": "Building Persistent Agents",
    "summary": "Persistent agents work toward goals, stay always on, improve over time, and span teams and tools. Learn how to design, observe, and govern their behavior.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/building-persistent-agents",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "langsmith-tool-gateway-secure-governed-tool-use-for-agents",
    "title": "LangSmith Tool Gateway: Secure, governed tool use for agents",
    "summary": "LangSmith Tool Gateway, now in Public Beta, handles credentials, identity, and access for every agent tool call, with policies, approvals, and traces.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/langsmith-tool-gateway",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "new-context-engineering-challenges-in-late-2026",
    "title": "New context engineering challenges in late 2026",
    "summary": "LangChain CEO Harrison Chase shares insights into the biggest harness engineering challenges with the emergence of proactive agents.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/context-engineering-challenges-late-2026",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "why-managed-agents-are-the-next-big-thing-in-agent-building",
    "title": "Why managed agents are the next big thing in agent building",
    "summary": "Managed Agents gives developers a managed way to build, run, and deploy Deep Agents with built-in runtime, streaming, sandboxes, evals, memory, and auth.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI",
      "AI Safety"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/why-managed-agents-are-the-next-big-thing-in-agent-building",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-we-optimized-browser-use-for-deep-agents",
    "title": "How We Optimized Browser Use for Deep Agents",
    "summary": "We compared seven browser toolsets for Deep Agents, picked Stagehand from Browserbase, and tuned it with LangSmith traces and evals. Here's what we learned.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI",
      "AI Safety"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/how-we-optimized-browser-use-for-deep-agents",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-to-build-proactive-always-on-agents-with-the-schedules-sdk-in-managed-agents",
    "title": "How to Build Proactive, Always-On Agents with the Schedules SDK in Managed Agents",
    "summary": "Most proactive agents run on a simple cron. Learn what scheduled runs unlock, from memory to smart triage, and how to add them to Managed Agents.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/proactive-agents",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "everything-we-shipped-at-interrupt",
    "title": "Everything we shipped at Interrupt",
    "summary": "From autonomous debugging to one-line deploys, here's every product LangChain launched at Interrupt 2026 to help teams build, test, and ship agents in production.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/interrupt-2026-overview",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "lego-2-x-4-steine-kombinationsmoglichkeiten-fur-elf-legosteine-ausgerechnet",
    "title": "Lego-2-x-4-Steine: Kombinationsmöglichkeiten für elf Legosteine ausgerechnet",
    "summary": "Ein Mathematiker hat nach 20 Jahren die Zahl der möglichen Kombinationen gefunden. Hochleistungrechner und KI haben geholfen. (Lego, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/lego-2-x-4-steine-kombinationsmoeglichkeiten-fuer-elf-legosteine-ausgerechnet-2612-216558.html",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ki-exportkontrollen-nvidia-verwaltungsrat-soll-zu-chipschmuggel-befragt-werden",
    "title": "KI-Exportkontrollen: Nvidia-Verwaltungsrat soll zu Chipschmuggel befragt werden",
    "summary": "Nach Jensen Huang und dem US-Handelsminister soll sich auch der Verwaltungsrat von Nvidia zum Chipschmuggel äußern. (Nvidia, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "NVIDIA",
      "RAG",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/ki-exportkontrollen-nvidia-verwaltungsrat-soll-zu-chipschmuggel-befragt-werden-2612-216556.html",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "a16z-star-martin-casado-on-why-we-shouldn-t-fear-an-ai-security-apocalypse",
    "title": "a16z star Martin Casado on why we shouldn’t fear an AI security apocalypse",
    "summary": "Andreessen Horowitz's star AI investor Martin Casado says of all the things that bother him about AI (and he has his list), cybersecurity doesn't scare him.",
    "categorySlug": "business",
    "tags": [
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/18/a16z-star-martin-casado-on-why-we-shouldnt-fear-an-ai-security-apocalypse/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removin",
    "title": "EFF calls on Google to let everyone turn off AI in Search, launches an AI-removing extension",
    "summary": "The digital rights group also introduced a free browser extension that removes AI-generated summaries from Google and Bing.",
    "categorySlug": "business",
    "tags": [
      "Google DeepMind",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/18/eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removing-extension/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "anthropic-wants-to-pace-ai-development-wall-street-is-betting-on-acceleration",
    "title": "Anthropic wants to pace AI development. Wall Street is betting on acceleration.",
    "summary": "Wall Street projects trillion-dollar revenues for Anthropic, even as the AI company, safety researchers, and lawmakers push for restrictions on the pace of development of increasingly powerful AI models.",
    "categorySlug": "business",
    "tags": [
      "Anthropic",
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/18/anthropic-wants-to-pace-ai-development-wall-street-is-betting-on-acceleration/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "mistral-5-inkling-interaction-perplexity-for-engineering",
    "title": "Mistral 5, Inkling Interaction, Perplexity for Engineering ‍",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "TLDR AI",
    "sourceUrl": "https://tldr.tech/ai/2026-12-18",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "why-europe-s-search-data-sharing-mandate-puts-users-privacy-at-risk",
    "title": "Why Europe’s search data sharing mandate puts users’ privacy at risk",
    "summary": "Machine Intelligence",
    "categorySlug": "research",
    "tags": [
      "Google DeepMind",
      "EU AI Act",
      "Hardware"
    ],
    "sourceName": "Google Research Blog",
    "sourceUrl": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "mathematical-proof-discovery-with-gemini",
    "title": "Mathematical proof discovery with Gemini",
    "summary": "Algorithms & Theory",
    "categorySlug": "research",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google Research Blog",
    "sourceUrl": "https://research.google/blog/mathematical-proof-discovery-with-gemini/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer",
    "title": "Beyond the bottleneck: Rapid AI prototyping with Model Specializer",
    "summary": "Health & Bioscience",
    "categorySlug": "research",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google Research Blog",
    "sourceUrl": "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "multi-cluster-is-where-you-start-not-where-you-end-up",
    "title": "Multi-cluster is where you start, not where you end up",
    "summary": "Why a fine-tuning service is multi-cluster from day one, and how we run ours: a portable dataplane, a cluster per workload, and GPUs that scale with the job queue.",
    "categorySlug": "tools",
    "tags": [
      "NVIDIA",
      "EU AI Act"
    ],
    "sourceName": "Together AI Blog",
    "sourceUrl": "https://www.together.ai/blog/multi-cluster-fine-tuning",
    "publishedAt": "2026-12-18",
    "aiGenerated": false,
    "humanReviewed": false
  }
];

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles
    .filter((a) => a.categorySlug === categorySlug)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBreakingArticles(): Article[] {
  return articles.filter((a) => a.breaking);
}

export function getEditorsPicks(): Article[] {
  return articles.filter((a) => a.editorsPick);
}

export function getLatestArticles(limit = 6): Article[] {
  return [...articles]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, limit);
}

export function getCategoryForArticle(article: Article) {
  return categories.find((c) => c.slug === article.categorySlug);
}

export function getTopTags(articlesToCount: Article[], limit = Infinity): string[] {
  const counts = new Map<string, number>();
  for (const article of articlesToCount) {
    for (const tag of article.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag]) => tag);
}
