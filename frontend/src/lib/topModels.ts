export type TopModel = {
  rank: number;
  name: string;
  provider: string;
  license: "Proprietär" | "Open-Weight" | "Open-Source";
  cutoff: string; // Zeitpunkt des Trainingsendes / Datenstichtag
  benchmarkHighlights: string;
  dataSources: {
    web: string;
    books: string;
    code: string;
    media: string;
  };
  strengths: string;
};

export const topModels: TopModel[] = [
  {
    rank: 1,
    name: "Claude Fable 5.1 / Opus 5 / Haiku 5.5",
    provider: "Anthropic (USA)",
    license: "Proprietär",
    cutoff: "August 2026",
    benchmarkHighlights: "Artificial Analysis Intelligence Index v5 Top-Tier, AA-Briefcase #1, SWE-bench Verified 78.4%, Haiku 5.5 (-90% API-Kosten)",
    dataSources: {
      web: "Massiv gefilterter Qualitäts-Web-Crawl unter strengem Ausschluss von PII und synthetischem Textrauschen; kuratierte Enzyklopädien und internationale Qualitätsmedien.",
      books: "Wissenschaftliche Verlagsarchive, lizenzierte Fachbibliotheken und akademische Repositorien (arXiv, PubMed, IEEE).",
      code: "Hochwertige GitHub-Repositories (Permissive Lizenzen), synthetische Reasoning-Traces und verifizierte Multi-Agenten-Workflows.",
      media: "Nativ omnimodal verarbeitete Architekturdiagramme, GUI-Interaktionsdaten und hochauflösende Dokumente mit Strukturparsing.",
    },
    strengths: "Weltweit führend bei agentischer Wissensarbeit, komplexem Software-Engineering und autonomer Forschung mit präziser Selbstreflexion, Extended-Thinking und extrem kosteneffizientem Haiku-5.5-Subagenten-Routing.",
  },
  {
    rank: 2,
    name: "OpenAI GPT-6 Astra / GPT-6.1 Terra & Sol",
    provider: "OpenAI (USA)",
    license: "Proprietär",
    cutoff: "September 2026",
    benchmarkHighlights: "Gleichauf an der Spitze in Intelligence & Coding Agent Index v5, ARC-AGI-2 Top-Score, OpenAI Daybreak Cyber-Abwehr & Misalignment-Monitoring",
    dataSources: {
      web: "Kuratierter globaler Web-Crawl mit strukturierter Echtzeit-Indizierung, lizenzierte Verlags- und Medienkooperationen sowie strukturierte Diskursdaten.",
      books: "Fachliteratur aus Höherer Mathematik, theoretischer Physik, Biomedizin und Rechtswissenschaften.",
      code: "Wettbewerbs-Coding-Plattformen, Algorithmensammlungen und massives Reinforcement Learning (RL) auf synthetischen Verifikations-Umgebungen.",
      media: "Multimodale Vektorgrafiken, Schaltpläne, wissenschaftliche Datenvisualisierungen und synchrone Audioströme.",
    },
    strengths: "Durchbruch bei wissenschaftlichem Frontier-Reasoning, Test-Time Compute Optimierung, industrieller Code-Synthese (Codex) und mehrschichtigem Alignment-Monitoring nach der neuen Model Spec (10/2026).",
  },
  {
    rank: 3,
    name: "Gemini 4 Carbon / Gemini 4 Argon",
    provider: "Google DeepMind (USA)",
    license: "Proprietär",
    cutoff: "Oktober 2026",
    benchmarkHighlights: "Gemini 4 Carbon (Next-Frontier Preview) & Argon, Intelligence Index v5 Spitzenfeld, Cybersicherheits- & Robotik-Spezialisierung, 4+ Mio. Tokens Kontext",
    dataSources: {
      web: "Echtzeitnaher Google Web-Index, weltweite News-Archive, Wikipedia und mehrsprachige redaktionelle Sammlungen mit SynthID-Wasserzeichen-Erkennung.",
      books: "Google Books Digitalisierungsprojekte, akademische Fachzeitschriften und internationale Rechtskommentare.",
      code: "Interne und Open-Source-Codebasen, hochparallele Programmier-Pipelines (Google Antigravity) und kontinuierliches automatisiertes Unit-Testing.",
      media: "Nativ durchgehend omnimodal trainiert auf Live-Video, Audio-Streams, Satelliten-, Robotik- und Genie-4-3D-Weltsimulationsdaten.",
    },
    strengths: "Riesiges Kontextfenster für ganze Codebasen; führend bei automatisierter Cybersicherheit, multimodaler Echtzeit-Simulation (Genie 4) und nativer SynthID-Kennzeichnung gemäß EU AI Act Art. 50.",
  },
  {
    rank: 4,
    name: "Mistral Large 4 („Le Chonk“)",
    provider: "Mistral AI (Frankreich / EU)",
    license: "Open-Weight",
    cutoff: "Oktober 2026",
    benchmarkHighlights: "Europas Billionen-Parameter-Flaggschiff (Open Weights auf Hugging Face), Top-Score bei Cybersecurity & Coding, Native EU AI Act Art. 53 Compliance",
    dataSources: {
      web: "Multilingualer Web-Crawl mit Schwerpunkt auf EU-Amtssprachen unter vollständiger europäischer Datenschutz-Auditierung.",
      books: "Europäische wissenschaftliche Archive, juristische Primärtexte (EUR-Lex) und technische Fachliteratur.",
      code: "Drei Wochen zusätzliches Post-Training auf verifizierten Software-Engineering-, Security-Audit- und Cyberabwehr-Repositories.",
      media: "Pixtral-Multimodal-Architektur für hochpräzises Verstehen komplexer europäischer Industrie- und Verwaltungsdokumente.",
    },
    strengths: "Europas leistungsstärkstes Open-Weight-Modell im Billionen-Parameter-Maßstab: volle Souveränität und Kontrolle für kritische Infrastrukturen, Cyberabwehr und DSGVO-/AI-Act-konforme On-Premise-Deployments.",
  },
  {
    rank: 5,
    name: "DeepSeek V4.1 Flash / DeepInfer",
    provider: "DeepSeek (China)",
    license: "Open-Weight",
    cutoff: "September 2026",
    benchmarkHighlights: "Intelligence Index 40–52, MATH-500 #1, Multi-Head Latent Attention v2, DeepInfer Ultra-Low Latency",
    dataSources: {
      web: "Multilingualer Web-Crawl (Chinesisch, Englisch, europäische Sprachen), offene Wissenschaftsarchive und kuratierte Fachforen.",
      books: "Mathematische Monografien, Lehrbücher und Preprints (arXiv) unter strikter Wahrung von Open-Access-Lizenzen.",
      code: "Öffentliche GitHub-Repositories und bahnbrechendes Reinforcement Learning mit reinen Selbstverifikations-Umgebungen.",
      media: "Hochgradig optimierte MoE-Architektur mit minimalem VRAM-Fußabdruck; native Dokumenten- und Chart-Verarbeitung.",
    },
    strengths: "Hocheffiziente Open-Weight-Architektur mit bahnbrechender Kosteneffizienz; herausragendes mathematisches und algorithmisches Reasoning bei minimalem Ressourcenbedarf.",
  },
  {
    rank: 6,
    name: "Grok 4.7 / Grok 4.6",
    provider: "xAI (USA)",
    license: "Proprietär",
    cutoff: "Oktober 2026 (mit X-Echtzeit-Feed)",
    benchmarkHighlights: "Grok 4.7 Hochleistungs-API mit extrem hohem Durchsatz, Colossus Supercluster II Training (200k+ GPUs), führend bei agentischer Effizienz",
    dataSources: {
      web: "Echtzeit-Datenstrom der X-Plattform, globale Nachrichtenfeeds und strukturierte Wissensdatenbanken.",
      books: "Technische Standardwerke, digitalisierte wissenschaftliche Bibliotheken und Enzyklopädien.",
      code: "Umfangreiche Open-Source-Repositories und systemnahe Dokumentationen für C++, Rust und Python.",
      media: "Multimodale Satelliten-, Bild- und Videoanalyse für Lagebeurteilungen in Echtzeit.",
    },
    strengths: "Höchste Echtzeit-Aktualität durch Live-Synthese globaler Ereignisse; exzellente logische Dekonstruktion komplexer Systeme und agentische Ausführung.",
  },
  {
    rank: 7,
    name: "Kimi K3.1 Pro / K3 (max)",
    provider: "Moonshot AI (China)",
    license: "Proprietär",
    cutoff: "September 2026",
    benchmarkHighlights: "Intelligence Index v5 Top-Gruppe, AA-Briefcase #2 (Elo 980+), 10 Mio. Long-Context Inferenz",
    dataSources: {
      web: "Globaler multilingualer Web-Crawl mit Fokus auf asiatische und europäische Primärquellen und Finanzarchive.",
      books: "Internationale wissenschaftliche Publikationen, juristische Urteilssammlungen und Fachmonografien.",
      code: "Umfangreiche Programmierkorpora für Web-, System- und Datenanalyse-Workflows.",
      media: "Optimierte Dokumenten- und Langform-PDF-Verarbeitung mit nativer Tabellen- und Diagrammextraktion.",
    },
    strengths: "Überragende Fähigkeiten bei agentischer Wissensarbeit und extrem langen Dokumentenanalysen ohne 'Lost-in-the-Middle'-Effekt.",
  },
  {
    rank: 8,
    name: "Meta Muse Wonder / Muse Spark Open",
    provider: "Meta AI (USA)",
    license: "Open-Weight",
    cutoff: "September 2026",
    benchmarkHighlights: "Muse Spark Open (1M Token Kontext für Agentic Coding) & Muse Wonder (Commercial Flagship), SWE-bench Verified 68%+",
    dataSources: {
      web: "Über 20 Billionen Tokens aus öffentlich zugänglichem Web unter strengen Qualitäts- und Entfernungsfiltern für PII.",
      books: "Bereinigte Open-Access-Buchdatensätze und akademische Textarchive.",
      code: "Über 5 Billionen Tokens Quellcode aller modernen Programmiersprachen inklusive synthetischer Denkketten und Agenten-Umgebungen.",
      media: "Nativ omnimodal trainiert auf lizenzierten Bild-, Audio- und Videosequenzen.",
    },
    strengths: "Zweigleisige Strategie aus dem kommerziellen Spitzenmodell Muse Wonder und dem offenen Agentic-Coding-Modell Muse Spark Open (1 Mio. Tokens Kontext) für volle Datenhoheit.",
  },
  {
    rank: 9,
    name: "Qwen 3.8 Max / Qwen-Image-2.1",
    provider: "Alibaba Cloud (China)",
    license: "Open-Weight",
    cutoff: "September 2026",
    benchmarkHighlights: "Intelligence Index 58, HumanEval 94%, Multilingual in 35+ Sprachen, integrierte EU-AI-Act-Transparenz-Wasserzeichen",
    dataSources: {
      web: "Über 20 Billionen Tokens aus globalen Web-Crawls unter ausgewogener Berücksichtigung europäischer und asiatischer Sprachen.",
      books: "Lexika, technische Fachbücher, Gesetzessammlungen und Bildungsmaterialien.",
      code: "GitHub, Entwicklerplattformen und umfangreiche synthetische Code-Instruktionsdaten.",
      media: "Qwen-VL und Qwen-Image-2.1 mit nativen Kennzeichnungs- und Wasserzeichenfunktionen gemäß EU AI Act Art. 50.",
    },
    strengths: "Hervorragende Programmierleistung, starkes mathematisches Reasoning und breite internationale Sprachabdeckung inklusive nativer EU-Transparenzfeatures.",
  },
  {
    rank: 10,
    name: "NVIDIA Nemotron 3.5 Super VL / Lightning",
    provider: "NVIDIA (USA)",
    license: "Open-Weight",
    cutoff: "Oktober 2026",
    benchmarkHighlights: "120B MoE Super VL & 30B/3B Lightning, Sub-10ms TTFT, Nemotron Transcribe & Granary v2 Multilingual",
    dataSources: {
      web: "Gezielt auf Dichte und Informationsgehalt gefilterte Web-Auszüge und technische Dokumentationen.",
      books: "Informatik-, Robotik- und ingenieurwissenschaftliche Fachpublikationen.",
      code: "CUDA-, C++- und Python-Repositories, Systemtreiber und hardwarenahe Optimierungs-Traces.",
      media: "Multimodale Vision-Language-Daten, Echtzeit-Sensorik (NVIDIA Cosmos) und mehrsprachige Audio-Korpora (Granary v2).",
    },
    strengths: "Extreme Inferenzgeschwindigkeit und Ressourcen-Effizienz vom lokalen RTX-Spark-Laptop (3B Active Lightning) bis zum Enterprise-Cluster (120B Super VL).",
  },
];
