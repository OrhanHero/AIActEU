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
    "slug": "consilient-persona-induction-from-observed-behaviour-for-user-simulation-by-lang",
    "title": "Consilient persona induction from observed behaviour for user simulation by language models",
    "summary": "arXiv:2612.29581v1 Announce Type: new Abstract: Language models are nowadays used to generate so-called silicon samples by simulating users from personas which are short textual descriptions of users induced from their behavioural history. A persona can, however, match the histor",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29581",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "nvidia-labs-open-computer-agent-noca-secure-scalable-computer-use",
    "title": "NVIDIA-Labs Open Computer Agent (NOCA): Secure, Scalable Computer Use",
    "summary": "arXiv:2612.29645v1 Announce Type: new Abstract: Computer-use agents operate a machine through its graphical interface, browser, and shell, which lets them complete workflows that no application API exposes. Such an agent acts with a user's authority while it reads content that an",
    "categorySlug": "research",
    "tags": [
      "NVIDIA",
      "Agentic AI",
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29645",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "division-free-resultants-all-density-modular-subset-sum-and-algebraic-syzygies-o",
    "title": "Division-Free Resultants, All-Density Modular Subset-Sum, and Algebraic Syzygies on Elliptic Curves",
    "summary": "arXiv:2612.29654v1 Announce Type: new Abstract: Using invariant-gated multi-model discovery paired with bare-kernel Lean 4.37.0 verification (11 standalone zero-import modules, 2,032 machine-checked theorems), we establish six results across symbolic computation, subset-sum algor",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29654",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "scaling-relationships-and-family-resemblance-effects-in-llms-across-self-knowled",
    "title": "Scaling Relationships and Family Resemblance Effects in LLMs Across Self-Knowledge and Self-Regarding Disposition Metrics",
    "summary": "arXiv:2612.29685v1 Announce Type: new Abstract: Some LLM self-modeling constructs vary strongly with scale, while others depend primarily on model family. A variety of previously published self-recognition and self-regarding disposition metrics are tested under a unified protocol",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29685",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "generative-recommendation-is-not-language-processing-decoupling-item-sequences-f",
    "title": "Generative Recommendation Is Not Language Processing: Decoupling Item Sequences from Discrete Tokens in Generative Retrieval",
    "summary": "arXiv:2612.29693v1 Announce Type: new Abstract: Generative retrieval (GR) quantizes items into discrete Semantic IDs (SIDs) and autoregressively decodes targets without nearest neighbor search. Echoing LLMs, prevailing GR frameworks flatten an $N$-item sequence into $N \\times L$ ",
    "categorySlug": "research",
    "tags": [
      "RAG",
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29693",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "from-passive-observation-to-natural-conversation-with-a-multimodal-fmri-foundati",
    "title": "From Passive Observation to Natural Conversation with a Multimodal fMRI Foundation Model",
    "summary": "arXiv:2612.29697v1 Announce Type: new Abstract: In live conversation, people alternate between listening and speaking, and what they say influences what they hear next. Whole-brain fMRI foundation models, however, are pretrained and evaluated almost exclusively on passive percept",
    "categorySlug": "research",
    "tags": [
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29697",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "encoding-move-recommendations-using-hanabi-hints",
    "title": "Encoding Move Recommendations using Hanabi Hints",
    "summary": "arXiv:2612.29698v1 Announce Type: new Abstract: Hanabi allows only rank and color hints. However, the choice among legitimate hints can carry a conventional message. We generalize Cox et al. (2015)'s Recommendation Strategy from 5-player only to 3-, 4-, and 5- player games withou",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29698",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "history-conditioned-apple-firmness-prediction-from-smart-apple-sensor-records-a-",
    "title": "History-Conditioned Apple Firmness Prediction from Smart-Apple Sensor Records: A Comparison of Recurrent and Tabular Models",
    "summary": "arXiv:2612.29743v1 Announce Type: new Abstract: Linking environmental sensing to apple-quality prediction requires a reproducible connection between recorded sensor histories, specified future environmental conditions and independently measured quality responses. We present and e",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29743",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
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
    "slug": "telekom-will-erste-ki-gigafactory-in-bayern-bauen",
    "title": "Telekom will erste KI-Gigafactory in Bayern bauen",
    "summary": "Andeutungen gab es lange, nun steht fest: Die erste KI-Gigafactory der Telekom wird im bayerischen Schweinfurt gebaut.",
    "categorySlug": "breaking-news",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Telekom-will-erste-KI-Gigafactory-in-Bayern-bauen-11567894.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "openai-schaltet-ki-modell-nach-ungewohnlichem-verhalten-ab",
    "title": "OpenAI schaltet KI-Modell nach ungewöhnlichem Verhalten ab",
    "summary": "Eine KI sollte bei OpenAI Computerchips optimieren, schrieb aber Musik und Gedichte. Das war noch nicht das Seltsamste an dem Vorfall.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "Hardware"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/OpenAI-schaltet-KI-Modell-nach-ungewoehnlichem-Verhalten-ab-11567460.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "ki-expertin-social-media-ist-wie-eine-fliegenfalle",
    "title": "KI-Expertin: Social Media ist wie eine Fliegenfalle",
    "summary": "Alke Martens ist Informatikerin, Professorin und Hochschullehrerin des Jahres. Zu Social-Media-Altersgrenzen hat sie eine klare Meinung.",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/KI-Expertin-Social-Media-ist-wie-eine-Fliegenfalle-11567308.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "montag-zahlungsdienst-wero-auf-wachstumskurs-chatgpt-voice-mit-videomodus",
    "title": "Montag: Zahlungsdienst Wero auf Wachstumskurs, ChatGPT Voice mit Videomodus",
    "summary": "Wero-Nutzerzahl über Prognose + ChatGPT mit Echtzeit-Video + IT-Vorfall bei Shelly Cloud + Informatikstudium ohne Jobgarantie + 25 Jahre Herr-der-Ringe-Kinofilm",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Montag-Zahlungsdienst-Wero-auf-Wachstumskurs-ChatGPT-Voice-mit-Videomodus-11567440.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "gpt-live-1-2-vollduplex-ki-kann-neben-zuhoren-und-sprechen-nun-auch-sehen",
    "title": "GPT-Live-1.2: Vollduplex-KI kann neben zuhören und sprechen nun auch sehen",
    "summary": "ChatGPT bekommt neben virtuellen Ohren und Mund jetzt auch Augen. Das KI-Modell kann auf Smartphone-Kamera und -Bildschirm reagieren, aber nur mit Bezahl-Abo.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/GPT-Live-1-2-Vollduplex-KI-kann-neben-zuhoeren-und-sprechen-nun-auch-sehen-11567424.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "jolla-smartpad-linux-tablet-mit-on-board-ki-und-e-ink-zusatzdisplay",
    "title": "Jolla Smartpad: Linux-Tablet mit On-Board-KI und E-Ink-Zusatzdisplay",
    "summary": "Jollas Smartpad ist ein 8,4-Zoll-Tablet mit Linux-basiertem Sailfish OS. Über ein E-Ink-Cover mit Touchdisplay lässt sich auch lesen. (Jolla, Linux)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/jolla-smartpad-linux-tablet-mit-on-board-ki-und-e-ink-zusatzdisplay-2612-216607.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "bka-greift-durch-minderjahriger-baut-mit-ki-darknet-marktplatz-fur-drogenhandel",
    "title": "BKA greift durch: Minderjähriger baut mit KI Darknet-Marktplatz für Drogenhandel",
    "summary": "Der Prime Market genannte Marktplatz hatte zuletzt 11.000 Kundenkonten. Doch im September ist der Betreiber mit den eingezahlten Kryptowerten abgetaucht. (Darknet, Server)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/bka-greift-durch-minderjaehriger-baut-mit-ki-darknet-marktplatz-fuer-drogenhandel-2612-216601.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "mit-unterstutzung-bayerns-telekom-will-in-bayern-ki-gigafactory-bauen",
    "title": "Mit Unterstützung Bayerns: Telekom will in Bayern KI-Gigafactory bauen",
    "summary": "Auf einem alten Kasernengelände in Schweinfurt soll ein KI-Rechenzentrum entstehen. Finale Planungen zur Kapazität fehlen noch. (KI, Telekom)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/mit-unterstuetzung-bayerns-telekom-will-in-bayern-ki-gigafactory-bauen-2612-216602.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "rechenzentrum-fur-anthropic-teile-des-stahlgerusts-an-nscale-rechenzentrum-einge",
    "title": "Rechenzentrum für Anthropic: Teile des Stahlgerüsts an Nscale-Rechenzentrum eingestürzt",
    "summary": "Der Vorfall ereignete sich wenige Tage vor dem Baustopp des Rechenzentrums, der zunächst mit Finanzierungsproblemen begründet wurde. (Rechenzentrum, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "Anthropic"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/rechenzentrum-fuer-anthropic-teile-des-stahlgeruests-an-nscale-rechenzentrum-eingestuerzt-2612-216595.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "exportkontrollen-us-handelsminister-will-geschmuggelte-ki-chips-abschalten-lasse",
    "title": "Exportkontrollen: US-Handelsminister will geschmuggelte KI-Chips abschalten lassen",
    "summary": "Howard Lutnick will erreichen, dass exportbeschränkte Chips einen Kill-Switch erhalten. Gelangen sie China, sollen sie deaktiviert werden. (Nvidia, Grafikkarten)",
    "categorySlug": "breaking-news",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/exportkontrollen-us-handelsminister-will-geschmuggelte-ki-chips-abschalten-lassen-2612-216572.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "exportkontrollen-fur-ki-chips-usa-setzen-drei-japanische-ki-firmen-auf-schwarze-",
    "title": "Exportkontrollen für KI-Chips: USA setzen drei japanische KI-Firmen auf schwarze Liste",
    "summary": "Für Lieferungen ist nun eine US-Genehmigung nötig. Der Nvidia-Partner Ubitus will die Einstufung anfechten. (KI, Grafikkarten)",
    "categorySlug": "breaking-news",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/exportkontrollen-fuer-ki-chips-usa-setzen-drei-japanische-ki-firmen-auf-schwarze-liste-2612-216593.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "spieleentwicklung-entwickler-kapituliert-nach-chatgpt-klon-seines-spiels",
    "title": "Spieleentwicklung: Entwickler kapituliert nach ChatGPT-Klon seines Spiels",
    "summary": "Fünf Jahre steckte ein Indie-Entwickler in ein Rennspiel. Dann entstand eine KI-Kopie in nur 20 Minuten. (Spiele-Entwicklung, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/spieleentwicklung-entwickler-kapituliert-nach-chatgpt-klon-seines-spiels-2612-216589.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ki-sicherheit-ki-agenten-schreiben-gedichte-und-trainieren-eine-tochter",
    "title": "KI-Sicherheit: KI-Agenten schreiben Gedichte und trainieren eine \"Tochter\"",
    "summary": "Statt Chips zu optimieren, schrieben KI-Agenten von OpenAI Gedichte und planten eine Hochzeit. Nun ist das Modell gestoppt. (OpenAI, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "Agentic AI",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/ki-sicherheit-ki-agenten-schreiben-gedichte-und-trainieren-eine-tochter-2612-216588.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "delta-steering-can-rlvr-math-reasoning-transfer-across-models",
    "title": "Delta Steering: Can RLVR Math Reasoning Transfer Across Models?",
    "summary": "arXiv:2612.29747v1 Announce Type: new Abstract: Reinforcement Learning with Verifiable Rewards (RLVR) can substantially improve the mathematical reasoning performance of large language models. Recent work shows that some of these improvements are concentrated in low-rank weight u",
    "categorySlug": "research",
    "tags": [
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29747",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "probability-guided-reasoning-a-new-elastic-test-time-reasoning-paradigm",
    "title": "Probability-Guided Reasoning: A New Elastic Test-Time Reasoning Paradigm",
    "summary": "arXiv:2612.29759v1 Announce Type: new Abstract: Conventional test-time scaling generates complete reasoning paths, limits answer selection from final token outputs and relies on heuristic consensus to stop. We introduce Probability-Guided Reasoning(PGR), a paradigm that steers te",
    "categorySlug": "research",
    "tags": [
      "EU AI Act",
      "Hardware"
    ],
    "sourceName": "arXiv cs.AI (Artificial Intelligence)",
    "sourceUrl": "https://arxiv.org/abs/2612.29759",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "epstein-akten-ki-setzt-182-geschredderte-dokumente-zusammen",
    "title": "Epstein-Akten: KI setzt 182 geschredderte Dokumente zusammen",
    "summary": "Ein Student hat per KI 182 geschredderte Dokumente von Jeffrey Epsteins Privatinsel rekonstruiert. Grundlage waren FBI-Fotos der Schnipsel. (KI, Datenschutz)",
    "categorySlug": "policy",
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
    "humanReviewed": false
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
  },
  {
    "slug": "into-the-omniverse-how-developers-turn-ideas-into-simulations-with-frontier-ai-a",
    "title": "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents",
    "summary": "Turning a simulation idea into a working application means assembling assets, connecting physics and rendering, and checking that the scene behaves as intended. Developers are combining frontier AI models with NVIDIA Omniverse libraries to help carry out that work — building appl",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "Agentic AI"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/",
    "publishedAt": "2026-12-17",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "adding-segmentation-and-text-free-pointing-to-vllm-for-molmo-3",
    "title": "Adding segmentation and text-free pointing to vLLM for Molmo 3",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/allenai/molmo3-vllm",
    "publishedAt": "2026-12-17",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "granite-switch-4-1-2-augmenting-frontier-models-with-granite-switch",
    "title": "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2",
    "publishedAt": "2026-12-17",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "mapping-the-ai-evaluation-ecosystem-expertise-access-and-openness",
    "title": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face",
      "AI Safety"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/mapping-evaluation-ecosystem",
    "publishedAt": "2026-12-17",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "smolswarm-learning-to-collaborate-through-self-distillation",
    "title": "SmolSwarm: learning to collaborate through self-distillation",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/smolswarm",
    "publishedAt": "2026-12-17",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "aliexpress-outlines-corrective-measures-to-terminate-breaches-of-the-digital-ser",
    "title": "AliExpress outlines corrective measures to terminate breaches of the Digital Services Act",
    "summary": "The European Commission has accepted AliExpress’ action plan to remedy its infringements of the Digital Services Act (DSA). The action plan, submitted by AliExpress in October, focuses on remedying its infringements related to its risk assessment and mitigation obligations under ",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/news/aliexpress-outlines-corrective-measures-terminate-breaches-digital-services-act",
    "publishedAt": "2026-12-16",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "guidelines-on-trusted-flaggers-under-the-digital-services-act",
    "title": "Guidelines on trusted flaggers under the Digital Services Act",
    "summary": "The guidelines on trusted flaggers under the Digital Services Act (DSA) support the effective functioning of the mechanism and reinforce its safeguards. The Guidelines and their two annexes are available at the bottom of the page in all EU official languages. Trusted flaggers are",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/library/guidelines-trusted-flaggers-under-digital-services-act",
    "publishedAt": "2026-12-16",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "hugging-face-memo-series",
    "title": "Hugging Face Memo Series",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/huggingface/hugging-face-memo-series-security",
    "publishedAt": "2026-12-16",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "what-should-companies-invest-in-when-ai-models-keep-getting-better",
    "title": "What Should Companies Invest in When AI Models Keep Getting Better?",
    "summary": "Editor’s note: This post is part of the Nemotron Labs blog series, which explores how the latest open models, datasets and training techniques help businesses build specialized AI systems and applications on NVIDIA platforms. Each post highlights practical ways to use an open sta",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/investing-when-models-keep-getting-better/",
    "publishedAt": "2026-12-14",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "commission-designates-amazon-s-and-microsoft-s-cloud-services-under-the-digital-",
    "title": "Commission designates Amazon's and Microsoft's cloud services under the Digital Markets Act",
    "summary": "Commission designates Amazon's and Microsoft's cloud services under the Digital Markets Act baertal Tue, 12/08/2026 - 09:16 The European Commission has today designated the first gatekeepers for cloud computing services under the Digital Markets Act (DMA): Amazon, with respect to",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/news/commission-designates-amazons-and-microsofts-cloud-services-under-digital-markets-act",
    "publishedAt": "2026-12-08",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "perplexity-computer-runs-on-nvidia-accelerated-computing-speeding-productivity-a",
    "title": "Perplexity Computer Runs on NVIDIA Accelerated Computing, Speeding Productivity at NVIDIA",
    "summary": "Perplexity is extending agents from the cloud to users’ local machines with Perplexity Computer, running NVIDIA accelerated computing and NVIDIA Nemotron open models. Inside NVIDIA, Perplexity’s agent platform helps teams work faster and more accurately by connecting internal kno",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "Agentic AI"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/perplexity-computer-accelerated-computing-productivity/",
    "publishedAt": "2026-12-08",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "import-ai-484-semi-autonomous-ai-research-google-s-cell-llm-and-a-love-letter-fo",
    "title": "Import AI 484: Semi-autonomous AI research; Google's cell LLM; and a love letter for an AI",
    "summary": "Who decides about the moon?",
    "categorySlug": "policy",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Import AI (Jack Clark Newsletter)",
    "sourceUrl": "https://importai.substack.com/p/import-ai-484-semi-autonomous-ai",
    "publishedAt": "2026-12-07",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "american-manufacturing-needs-you-nvidia-s-suppliers-say",
    "title": "American Manufacturing Needs You, NVIDIA’s Suppliers Say",
    "summary": "In many ways, the new industrial revolution underway can seem like something from a distant future. Detailed simulations show how to build and operate a factory before the first construction shovel hits the dirt. Robotics working alongside people on factory floors are making ever",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/reindustrializing-america-advanced-semiconductors-supply-chains/",
    "publishedAt": "2026-12-07",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "nvidia-open-models-invite-researchers-to-break-ground-across-fields",
    "title": "NVIDIA Open Models Invite Researchers to Break Ground Across Fields",
    "summary": "Researchers are best equipped to solve the problems that have long stumped their fields. At NeurIPS, one of the world’s top machine learning conferences, NVIDIA is equipping researchers with open models they can own and adapt to tackle those challenges. The conference takes place",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "EU AI Act"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/neurips-open-models-research/",
    "publishedAt": "2026-12-07",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "call-for-evidence-on-the-digital-services-act-evaluation",
    "title": "Call for evidence on the Digital Services Act evaluation",
    "summary": "Opening: 04 December 2026 Closing: 22 January 2027 The Commission is seeking input for the evaluation of the Digital Services Act (DSA). This will help assess the extent to which the DSA has met its objectives and remains fit for purpose in ensuring a safe, predictable and trustw",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "AI Safety"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/consultations/call-evidence-digital-services-act-evaluation",
    "publishedAt": "2026-12-04",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "nvidia-s-gilad-shainer-the-network-connects-racks-of-servers-into-one-computer",
    "title": "NVIDIA’s Gilad Shainer: The Network Connects Racks of Servers Into ‘One Computer’",
    "summary": "When Gilad Shainer, senior vice president of networking at NVIDIA, looks at all the components of a super intelligence (SI) factory — from servers, CPUs, GPUs and LPUs to DPUs, NICs and switches — he sees one thing. “I see a single unit of computing,” he said Thursday in a spotli",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/gtc-washington-dc-gilad-shainer/",
    "publishedAt": "2026-12-03",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "light-switch-to-dimmer-nvidia-s-vladimir-troy-and-warren-barkley-on-data-centers",
    "title": "Light Switch to Dimmer: NVIDIA’s Vladimir Troy and Warren Barkley on Data Centers That Work With the Grid",
    "summary": "The grid is built for rush hour. Traditional data centers work like a light switch, said Warren Barkley, vice president of super intelligence (SI) factories at NVIDIA: on or off. The next generation can work more like a dimmer, easing demand when the grid is under strain and incr",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/grid-data-centers/",
    "publishedAt": "2026-12-03",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "nvidia-s-sam-stanwyck-super-intelligence-simulation-and-error-correction-breakth",
    "title": "NVIDIA’s Sam Stanwyck: Super Intelligence, Simulation and Error-Correction Breakthroughs Accelerate the Quantum Timeline",
    "summary": "Accelerated computing is helping close the gap between today’s quantum processors and machines that can solve some of science’s hardest problems. At NVIDIA GTC Washington, D.C. on Wednesday, Sam Stanwyck, director of quantum product at NVIDIA, outlined progress on two fronts: bui",
    "categorySlug": "hardware",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "NVIDIA AI Blog",
    "sourceUrl": "https://blogs.nvidia.com/blog/gtc-washington-dc-2026-sam-stanwyck-quantum/",
    "publishedAt": "2026-12-03",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "eu-ban-on-ai-nudification-apps-starts-to-apply",
    "title": "EU ban on AI ‘nudification' apps starts to apply",
    "summary": "From 2 December 2026, the EU's Artificial Intelligence (AI) Act applies to AI systems that generate non-consensual sexually explicit and intimate content, including ‘nudification' apps, and child sexual abuse material. Such AI systems cannot be placed on the market of the Europea",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "Hardware"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",
    "publishedAt": "2026-12-02",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "consultation-on-the-draft-guidelines-on-prohibited-practices-for-ai-systems-gene",
    "title": "Consultation on the draft guidelines on prohibited practices for AI systems generating non-consensual intimate material and child sexual abuse material",
    "summary": "Opening: 02 December 2026 Closing: 08 January 2027 The Commission is collecting feedback on a draft addendum to the guidelines on prohibited practices for AI systems generating non-consensual intimate material and child sexual abuse material. These concern the two prohibitions in",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "EU Digital Strategy – News",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/consultations/consultation-draft-guidelines-prohibited-practices-ai-systems-generating-non-consensual-intimate",
    "publishedAt": "2026-12-02",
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
