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
    "slug": "anthropic-bremst-claude-us-senat-chip-exportkontrollen-gemini-helium-gpt-live-1-2-meta-muse-glimmer",
    "title": "Anthropic bremst Claude aus Sicherheitsgründen – US-Senat verschärft Chip-Exportkontrollen, Google startet Gemini Helium & OpenAI stellt GPT-Live-1.2 vor",
    "summary": "Jahresendspurt zwischen Sicherheitsbremsen, Geopolitik und neuen Modellgenerationen: Anthropic drosselt Claude angesichts eskalierender Sicherheitsdebatten, während der US-Senat neue Chip-Exportkontrollen verabschiedet und ein FAA-Whistleblower vor überhastetem KI-Einsatz in der US-Flugsicherung warnt – ein Lehrbuchfall für Hochrisiko-KI in kritischer Infrastruktur nach Anhang III des EU AI Act. Parallel dazu legen die Frontier-Labore nach: Google präsentiert ‚Gemini Helium‘, OpenAI startet ‚GPT-Live-1.2‘ mit Full-Duplex-Video sowie eine Studie zur Messbarkeit menschlicher Aufsicht (Art. 14), und Meta veröffentlicht mit ‚Muse Glimmer 1.5‘ ein neues offenes Coding-Modell.",
    "categorySlug": "policy",
    "tags": [
      "Anthropic",
      "Google",
      "OpenAI",
      "Meta",
      "AI Safety",
      "EU AI Act"
    ],
    "sourceName": "Golem.de / Heise Online / OpenAI News / TechCrunch",
    "sourceUrl": "https://www.golem.de/news/ki-sicherheit-anthropic-bremst-claude-aus-2612-216575.html",
    "publishedAt": "2026-12-21",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (21.12.2026): Anthropics Sicherheitsdrosselung, OpenAIs neue Studie zur Messbarkeit menschlicher Aufsicht bei agentischer Forschung (Art. 14) und die FAA-Whistleblower-Warnung zur KI-Flugsicherung (Anhang III) zeigen, dass Governance und Oversight nun direkt über den Produktiveinsatz von Frontier-Modellen entscheiden.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Golem.de",
        "label": "KI-Sicherheit: Anthropic bremst Claude aus",
        "url": "https://www.golem.de/news/ki-sicherheit-anthropic-bremst-claude-aus-2612-216575.html"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Gemini Helium: Google präsentiert die nächste KI",
        "url": "https://www.heise.de/news/Gemini-Helium-Google-praesentiert-die-naechste-KI-11566710.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "community",
        "sourceName": "OpenAI News",
        "label": "Staying in the loop: Measuring human oversight of agent-mediated AI research",
        "url": "https://openai.com/index/human-oversight-of-ai-research"
      },
      {
        "group": "community",
        "sourceName": "Heise Online",
        "label": "Meta Muse Glimmer 1.5: Neues offenes KI-Modell für Coding",
        "url": "https://www.heise.de/news/Meta-Muse-Glimmer-1-5-Neues-offenes-KI-Modell-fuer-Coding-11567304.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "US Senate passes new chip export controls",
        "url": "https://techcrunch.com/2026/12/20/us-senate-passes-new-chip-export-controls/"
      },
      {
        "group": "hintergrund",
        "sourceName": "OpenAI News",
        "label": "Introducing GPT-Live-1.2 with full-duplex video",
        "url": "https://openai.com/index/introducing-gpt-live-1-2"
      }
    ],
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "openai-gpt-6-3-astra-ipo-druck-safety-insider-huawei-10-billionen-mozilla-gpt-6-cyber",
    "title": "GPT-6.3 Astra & IPO-Druck bei OpenAI – Ex-Safety-Insider fordern Gesetzgeber zum Handeln auf, Mozilla findet 146 Firefox-Bugs mit KI & China plant 10-Billionen-Modelle",
    "summary": "Wirtschaftlicher Druck trifft auf beschleunigte Frontier-Fähigkeiten: Während OpenAI mit ‚GPT-6.3 Astra‘ deutlich niedrigere Kosten pro Aufgabe bewirbt, verfehlt das Unternehmen laut US-Medien eigene Umsatzziele und forciert einen Börsengang bereits Anfang 2027. Gleichzeitig wenden sich ehemalige Sicherheitsforscher von OpenAI und Anthropic direkt an Gesetzgeber, um verbindliche Leitplanken für Frontier-Labore durchzusetzen – ein Thema, das nach Ablauf der EU-AI-Act-Übergangsfrist (Art. 111) auch in Europa an Schärfe gewinnt. Technologisch zeigt Mozilla mit 146 per GPT-6 Cyber entdeckten Firefox-Schwachstellen den praktischen Sicherheitsnutzen autonomer Prüf-Agenten, während Huawei für 2027 chinesische KI-Modelle mit bis zu zehn Billionen Parametern ankündigt.",
    "categorySlug": "policy",
    "tags": [
      "OpenAI",
      "Anthropic",
      "AI Safety",
      "EU AI Act",
      "Cybersecurity",
      "Models"
    ],
    "sourceName": "Heise Online / OpenAI News / TechCrunch / Golem.de",
    "sourceUrl": "https://www.heise.de/news/US-Medien-OpenAI-verfehlt-Umsatzziele-und-will-schneller-an-die-Boerse-11558763.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-14",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (14.12.2026): Zwischen OpenAIs IPO-Beschleunigung, dem Appell ehemaliger Safety-Insider an Parlamente und Chinas 10-Billionen-Parameter-Roadmap rückt die Durchsetzung der Systemrisiko-Pflichten nach Art. 51–55 EU AI Act ins Zentrum – während Mozillas GPT-6-Cyber-Audit zeigt, wie KI-gestützte Sicherheitsprüfungen (Art. 15) operativ greifen.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "US-Medien: OpenAI verfehlt Umsatzziele und will schneller an die Börse",
        "url": "https://www.heise.de/news/US-Medien-OpenAI-verfehlt-Umsatzziele-und-will-schneller-an-die-Boerse-11558763.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "berichterstattung",
        "sourceName": "OpenAI News",
        "label": "Introducing GPT-6.3 Astra",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra"
      },
      {
        "group": "community",
        "sourceName": "OpenAI News",
        "label": "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs",
        "url": "https://openai.com/business/customer-stories/mozilla-firefox-security"
      },
      {
        "group": "community",
        "sourceName": "AWS Machine Learning Blog",
        "label": "Introducing Claude Managed Agents for Amazon Bedrock (preview)",
        "url": "https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers",
        "url": "https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/"
      },
      {
        "group": "hintergrund",
        "sourceName": "Golem.de",
        "label": "Huawei-VP: China plant für 2027 KI-Modelle mit zehn Billionen Parametern",
        "url": "https://www.golem.de/news/huawei-vp-china-plant-fuer-2027-ki-modelle-mit-zehn-billionen-parametern-2612-216323.html"
      }
    ],
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "nvidia-blackwell-shanghai-krypto-durchbruch-anthropic-sabotage-openai-apple-klage",
    "title": "Nvidia-Blackwell-Racks in Shanghai aufgetaucht – KI-Labore halten Krypto-Durchbruch zurück, Anthropic weist Sabotage-Vorwurf zurück & OpenAI verklagt Apple",
    "summary": "Zwei Tage vor Ablauf der EU-AI-Act-Übergangsfrist am 2. Dezember 2026 verschärfen sich Hardware-, Sicherheits- und Machtkonflikte weltweit: In Shanghai sind Server-Racks mit exportbeschränkten Nvidia-Blackwell-GPUs aufgetaucht, was die Debatte um Lieferketten-Kontrolle neu entfacht. Parallel dazu halten führende KI-Labore laut Berichten einen brisanten Kryptografie-Durchbruch aus Sicherheitsgründen unter Verschluss, während Anthropic Vorwürfe zurückweist, Claude sei auf verdeckte Arbeits-Sabotage trainiert worden. Auf Plattform-Ebene eskaliert der Rechtsstreit zwischen OpenAI und Apple über unzulässigen Druck auf Zulieferer.",
    "categorySlug": "policy",
    "tags": [
      "NVIDIA",
      "Anthropic",
      "OpenAI",
      "Apple",
      "AI Safety",
      "Cybersecurity"
    ],
    "sourceName": "Heise Online / Golem.de / TechCrunch",
    "sourceUrl": "https://www.heise.de/news/Nach-Huang-Affaere-Blackwell-Racks-tauchen-in-Shanghai-auf-11541610.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-11-30",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (30.11.2026): Zwischen Hardware-Exportumgehung (Blackwell in Shanghai), zurückgehaltenen Krypto-Fähigkeiten und Sabotage-Debatten um Frontier-Modelle wird deutlich, warum der EU AI Act (Art. 51–55 Systemrisiken und Art. 15 Robustheit/Cybersicherheit) verbindliche Audit- und Transparenzpflichten einfordert.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Nvidia-Affäre: Racks mit exportbeschränkten Blackwell-GPUs in Shanghai",
        "url": "https://www.heise.de/news/Nach-Huang-Affaere-Blackwell-Racks-tauchen-in-Shanghai-auf-11541610.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Golem.de",
        "label": "Kryptografie: KI-Labore sollen brisanten Durchbruch zurückhalten",
        "url": "https://www.golem.de/news/kryptografie-ki-labore-sollen-brisanten-durchbruch-zurueckhalten-2611-215780.html"
      },
      {
        "group": "community",
        "sourceName": "TechCrunch",
        "label": "Anthropic denies that Claude is ‘trained to sabotage work’",
        "url": "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/"
      },
      {
        "group": "community",
        "sourceName": "Golem.de",
        "label": "KI-gestützte Softwareentwicklung: Wenn das Gedächtnis von Coding-Agenten zum Problem wird",
        "url": "https://www.golem.de/news/ki-gestuetzte-softwareentwicklung-wenn-das-gedaechtnis-von-coding-agenten-zum-problem-wird-2611-215745.html"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "OpenAI’s new countersuit accuses Apple of ‘unlawfully pressuring vendors’",
        "url": "https://techcrunch.com/2026/11/28/openais-new-countersuit-accuses-apple-of-unlawfully-pressuring-vendors/"
      },
      {
        "group": "hintergrund",
        "sourceName": "Heise Online",
        "label": "Sycophancy: Warum schmeichelnde Chatbots ein Problem sind",
        "url": "https://www.heise.de/hintergrund/Sycophancy-Warum-schmeichelnde-Chatbots-ein-Problem-sind-11501419.html?wt_mc=rss.red.ho.ho.atom.beitrag_plus.beitrag_plus"
      }
    ],
    "breaking": true,
    "editorsPick": true
  },
  {
    "slug": "verbraucherzentrale-abmahnung-openai-anthropic-signal-os-ki-ueberwachung-eu-quantum-act",
    "title": "Verbraucherzentrale mahnt OpenAI & Anthropic ab – Signal blockiert OS-KI-Überwachung, Billig-Inferenz greift Secrets ab & EU startet ‚Quantum Act‘",
    "summary": "Verschärfter Rechts- und Sicherheitsdruck kurz vor dem Stichtag 2. Dezember 2026: Die Verbraucherzentrale geht mit Abmahnungen gegen OpenAI und Anthropic vor, während Signal per Screenshot-Blockade Widerstand gegen tief im Betriebssystem verankerte KI-Agenten leistet. Gleichzeitig warnen Sicherheitsforscher vor kompromittierten Billig-Inferenz-Endpunkten, die API-Secrets abgreifen, und S&P prüft nach dem Chip-Exportstopp nach Südostasien eine Herabstufung von Nvidias Kreditrating. In Brüssel reagiert die EU-Kommission mit dem Vorschlag für einen ‚Quantum Act‘ samt Sovereign Tech Equity Fund auf die wachsende technologische Abhängigkeit.",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "Verbraucherschutz",
      "OpenAI",
      "Anthropic",
      "Cybersecurity",
      "NVIDIA"
    ],
    "sourceName": "Heise Online / EU Digital Strategy / TechCrunch / arXiv",
    "sourceUrl": "https://www.heise.de/news/Verbraucherzentrale-mahnt-OpenAI-und-Anthropic-ab-11540670.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-11-28",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (28.11.2026): Wenige Tage vor Ablauf der EU-AI-Act-Übergangsfrist für Altsysteme am 2. Dezember 2026 zeigen die Abmahnungen der Verbraucherzentrale, Signals Schutzmaßnahme gegen OS-Screen-Scraping und Warnungen vor unsicheren Inferenz-Proxys, dass Rechtsdurchsetzung und Supply-Chain-Sicherheit (Art. 15/50/53 EU AI Act) nun operativ greifen.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Verbraucherzentrale mahnt OpenAI und Anthropic ab",
        "url": "https://www.heise.de/news/Verbraucherzentrale-mahnt-OpenAI-und-Anthropic-ab-11540670.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Signal blockiert Screenshots: Widerstand gegen KI-Überwachung im Betriebssystem",
        "url": "https://www.heise.de/news/KI-Agenten-im-Betriebssystem-Datenschuetzer-schlagen-Alarm-wegen-Ueberwachung-11541373.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "community",
        "sourceName": "Heise Online",
        "label": "AI-Supply-Chain: Günstige Inferenzangebote greifen Secrets ab",
        "url": "https://www.heise.de/news/AI-Supply-Chain-Guenstige-Inferenzangebote-greifen-Secrets-ab-11540914.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag"
      },
      {
        "group": "community",
        "sourceName": "arXiv cs.CL",
        "label": "The Bundesrat corpus: A dataset of political discourse in the German Federal Council",
        "url": "https://arxiv.org/abs/2611.33173"
      },
      {
        "group": "hintergrund",
        "sourceName": "EU Digital Strategy",
        "label": "Commission proposes Quantum Act and new Sovereign Tech Equity Fund",
        "url": "https://digital-strategy.ec.europa.eu/en/news/commission-proposes-quantum-act-and-new-sovereign-tech-equity-fund-strengthen-europes-industrial"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "S&P considers Nvidia credit downgrade over governance and key-man risks",
        "url": "https://techcrunch.com/2026/11/25/sp-considers-nvidia-credit-downgrade-over-governance-and-key-man-risks/"
      }
    ],
    "breaking": false,
    "editorsPick": true
  },
  {
    "slug": "anthropic-rekord-ipo-apple-mac-agent-governance-eu-apply-ai-summit",
    "title": "Anthropic-Rekord-IPO & Agenten-Ära: Gründer erlösen fast 2 Mrd. USD – Apple testet Mac-Steuerung per KI, BMW skaliert Agent-Governance & EU treibt ‚Apply AI Summit‘ voran",
    "summary": "Zäsur an den Kapitalmärkten und in der Enterprise-Praxis: Anthropics sieben Gründer haben beim historischen Börsengang fast zwei Milliarden US-Dollar erlöst – ein beispielloser Kapitalzufluss für Frontier-KI, der zugleich die Frage nach Governance und Systemrisiken börsennotierter Modellanbieter nach Artikel 51–55 EU AI Act verschärft. Auf Endgeräte-Ebene arbeitet Apple Berichten zufolge an einem eigenen KI-Agenten zur direkten Steuerung von macOS, während AWS mit ‚Bedrock AgentCore Payments‘ Zahlungsabläufe für Agenten im Marketplace freischaltet und BMW zeigt, wie Hunderte KI-Agenten unternehmensweit über Tausende Entwickler hinweg gesteuert werden. Sowohl LangChain (‚Agent Governance starts with Observability‘) als auch neue arXiv-Forschungen zu Sabotage-Audits bei KI-Sicherheits-Transkripten unterstreichen jedoch, dass lückenlose Protokollierung (Art. 12) und menschliche Aufsicht (Art. 14) zum Engpass werden. In Brüssel setzt die EU-Kommission parallel mit dem ‚Apply AI Summit‘ auf industrielle KI-Adoption und geht im Rahmen des Digital Services Act gegen Temu wegen illegaler Produkte vor.",
    "categorySlug": "policy",
    "tags": [
      "Anthropic",
      "Apple",
      "Agentic AI",
      "EU AI Act",
      "AI Safety",
      "Governance"
    ],
    "sourceName": "TechCrunch / EU Digital Strategy / AWS ML Blog / LangChain Blog / arXiv",
    "sourceUrl": "https://techcrunch.com/2026/11/19/anthropics-7-founders-cashed-out-nearly-2b-in-record-breaking-ipo/",
    "publishedAt": "2026-11-20",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (20.11.2026): Mit Anthropics Rekord-IPO, Apples geplantem macOS-Agenten und produktiven Agenten-Bezahlsystemen (AWS AgentCore) rückt operative Agent-Governance ins Zentrum. Die Kombination aus industrieller Skalierung (BMW-Fallstudie, Apply AI Summit) und neuen Audit-Warnungen aus der Sicherheitsforschung (arXiv:2611.21832) zeigt, warum Observability (Art. 12) und wirksame menschliche Kontrolle (Art. 14 EU AI Act) unverzichtbar sind.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "TechCrunch",
        "label": "Anthropic’s 7 founders cashed out nearly $2B in record-breaking IPO",
        "url": "https://techcrunch.com/2026/11/19/anthropics-7-founders-cashed-out-nearly-2b-in-record-breaking-ipo/"
      },
      {
        "group": "berichterstattung",
        "sourceName": "TechCrunch",
        "label": "Apple may be developing its own AI agent that runs your Mac",
        "url": "https://techcrunch.com/2026/11/19/apple-may-be-developing-its-own-ai-agent-that-runs-your-mac/"
      },
      {
        "group": "berichterstattung",
        "sourceName": "EU Digital Strategy",
        "label": "Commission hosts Apply AI Summit to boost Europe’s AI innovation and uptake",
        "url": "https://digital-strategy.ec.europa.eu/en/news/commission-hosts-apply-ai-summit-boost-europes-ai-innovation-and-uptake"
      },
      {
        "group": "hintergrund",
        "sourceName": "LangChain Blog",
        "label": "Why agent governance starts with observability",
        "url": "https://www.langchain.com/blog/agent-governance-observability"
      },
      {
        "group": "hintergrund",
        "sourceName": "AWS Machine Learning Blog",
        "label": "How the BMW Group governs hundreds of agents across thousands of developers",
        "url": "https://aws.amazon.com/blogs/machine-learning/how-the-bmw-group-governs-hundreds-of-agents-across-thousands-of-developers/"
      },
      {
        "group": "hintergrund",
        "sourceName": "EU Digital Strategy",
        "label": "Commission preliminarily finds Temu in breach of the Digital Services Act",
        "url": "https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-temu-breach-digital-services-act-failure-tackle-sale-illegal"
      },
      {
        "group": "community",
        "sourceName": "AWS Machine Learning Blog",
        "label": "Enable AI agents to pay for AWS Marketplace x402 products with Bedrock AgentCore",
        "url": "https://aws.amazon.com/blogs/machine-learning/enable-ai-agents-to-pay-for-aws-marketplace-x402-products-with-amazon-bedrock-agentcore-payments/"
      },
      {
        "group": "community",
        "sourceName": "arXiv cs.AI",
        "label": "Auditors Struggle to Catch Sabotage In End-to-End Transcripts of AI Safety Research",
        "url": "https://arxiv.org/abs/2611.21832"
      }
    ],
    "breaking": false,
    "editorsPick": false
  },
  {
    "slug": "nvidia-krise-jensen-huang-openai-chatgpt-wallet-klage-ki-entwicklungsstopp-ubuntu-inference-manager",
    "title": "Beben in der KI-Branche: Nvidia-Führungskrise nach Jensen Huangs Abgang erschüttert Lieferketten – OpenAI startet ‚ChatGPT Wallet‘ für autonome Agenten-Käufe & Klage fordert Entwicklungsstopp",
    "summary": "Historisches Beben in der globalen KI-Infrastruktur: Nach dem abrupten Abgang von Nvidia-CEO Jensen Huang im Zuge der Megaspeed-Chip-Affäre fordern Belegschaft und Tech-Führungskräfte per Petition seine Rückkehr, während asiatische Regierungen und Venture-Capital-Geber vor Verwerfungen bei Hardware-Lieferketten und Startup-Finanzierungen warnen. Zeitgleich treibt OpenAI die Kommerzialisierung autonomer Agenten weiter voran und startet ‚ChatGPT Wallet‘, womit KI-Assistenten eigenständig Einkäufe und Transaktionen für Nutzer abwickeln – ein massiver Prüfstein für Transparenz-, Autorisierungs- und Haftungsregeln nach Artikel 14 und 50 des EU AI Act sowie der europäischen Zahlungsdienste-Regulierung. Parallel dazu löst OpenAI sein Robotik-Team auf, während in Kalifornien eine aufsehenerregende Klage einen sofortigen Entwicklungsstopp für Frontier-KI wegen katastrophaler Sicherheitsrisiken verlangt. Im Open-Source- und Edge-Bereich setzt Canonical ein wichtiges Zeichen für lokale Souveränität: Der neue Ubuntu ‚Inference Manager‘ vereinfacht den lokalen Betrieb von Sprachmodellen direkt auf eigener Hardware.",
    "categorySlug": "policy",
    "tags": [
      "NVIDIA",
      "OpenAI",
      "Agentic AI",
      "EU AI Act",
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "Heise Online / TechCrunch / OpenAI News / Golem.de",
    "sourceUrl": "https://www.heise.de/news/Nvidia-Angestellte-wollen-Jensen-Huang-zurueck-11525279.html",
    "publishedAt": "2026-11-15",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Leitartikel der Woche (15.11.2026): Die Führungskrise bei Nvidia zeigt die extreme Konzentration der globalen KI-Hardware-Lieferkette. Gleichzeitig markiert ‚ChatGPT Wallet‘ den Übergang von reinen Informations-Agenten zu wirtschaftlich handelnden Systemen mit realen Finanztransaktionen – ein Bereich, in dem der EU AI Act strikte menschliche Kontrolle (Art. 14) und klare Kennzeichnungspflichten (Art. 50) zwingend vorschreibt.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Nvidia-Angestellte wollen Jensen Huang zurück",
        "url": "https://www.heise.de/news/Nvidia-Angestellte-wollen-Jensen-Huang-zurueck-11525279.html"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "OpenAI startet ChatGPT Wallet: KI-Agenten kaufen für Nutzer ein",
        "url": "https://www.heise.de/news/OpenAI-startet-ChatGPT-Wallet-KI-Agenten-kaufen-fuer-Nutzer-ein-11525597.html"
      },
      {
        "group": "berichterstattung",
        "sourceName": "OpenAI News",
        "label": "Introducing ChatGPT Wallet",
        "url": "https://openai.com/index/introducing-chatgpt-wallet"
      },
      {
        "group": "hintergrund",
        "sourceName": "Heise Online",
        "label": "Kalifornien: Klage fordert Stopp der KI-Entwicklung wegen katastrophaler Risiken",
        "url": "https://www.heise.de/news/Kalifornien-Klage-fordert-Stopp-der-KI-Entwicklung-wegen-katastrophaler-Risiken-11525487.html"
      },
      {
        "group": "hintergrund",
        "sourceName": "TechCrunch",
        "label": "Asian governments react to Nvidia CEO Jensen Huang’s exit",
        "url": "https://techcrunch.com/2026/11/14/asian-governments-react-to-nvidia-ceo-jensen-huangs-exit/"
      },
      {
        "group": "hintergrund",
        "sourceName": "Golem.de",
        "label": "Neue Gewichtung: OpenAI löst Robotik-Team auf",
        "url": "https://www.golem.de/news/neue-gewichtung-openai-loest-robotik-team-auf-2611-215222.html"
      },
      {
        "group": "community",
        "sourceName": "Heise Online",
        "label": "Inference Manager: Neues Ubuntu-Tool verwaltet lokale KI-Modelle",
        "url": "https://www.heise.de/news/Inference-Manager-neues-Ubuntu-Tool-verwaltet-lokale-KI-Modelle-11525275.html"
      },
      {
        "group": "community",
        "sourceName": "AWS Machine Learning Blog",
        "label": "OpenFold3 on Amazon SageMaker JumpStart: Predict biomolecular structures",
        "url": "https://aws.amazon.com/blogs/machine-learning/openfold3-on-amazon-sagemaker-jumpstart-predict-biomolecular-structures/"
      }
    ],
    "breaking": false,
    "editorsPick": false
  },
  {
    "slug": "crowdstrike-ki-killswitch-cncf-agenten-sicherheit-justiz-hochrisiko-alphagenome-2",
    "title": "Not-Aus für autonome Systeme: CrowdStrike startet KI-Killswitch nach agentischen Vorfällen – CNCF standardisiert Agenten-Sicherheit & KI in der Justiz entfacht Hochrisiko-Debatte",
    "summary": "Die praktische Umsetzung der Sicherheits- und Kontrollanforderungen des EU AI Act erreicht Mitte November 2026 die Infrastruktur-Ebene: Angesichts eskalierender Risiken durch autonome Agenten hat CrowdStrike ein Notabschaltungs-Framework („KI-Killswitch“) vorgestellt, mit dem kompromittierte oder fehlgeleitete Agenten-Workloads netzwerkweit in Millisekunden gestoppt und isoliert werden können – eine direkte technische Antwort auf Artikel 14 und Artikel 55 der KI-Verordnung. Parallel dazu kündigt die CNCF auf der KubeCon 2026 neue Sandboxing-Standards für KI-Agenten in Kubernetes an, während Sachsens Justiz-Pilotprojekte die Debatte um Hochrisiko-KI nach Anhang III neu entfachen.",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "AI Safety",
      "Agentic AI",
      "Cybersecurity",
      "Google DeepMind"
    ],
    "sourceName": "Heise Online / Google DeepMind / EU Digital Strategy",
    "sourceUrl": "https://www.heise.de/news/Stoppen-und-kappen-CrowdStrike-stellt-KI-Killswitch-vor-11508930.html",
    "publishedAt": "2026-11-12",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Mit CrowdStrikes KI-Killswitch und den CNCF-Sicherheitsleitlinien wird die Forderung nach wirksamer menschlicher Aufsicht (Art. 14 EU AI Act) erstmals auf Infrastrukturebene operationalisiert.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "Stoppen und kappen: CrowdStrike stellt KI-Killswitch für autonome Agenten vor",
        "url": "https://www.heise.de/news/Stoppen-und-kappen-CrowdStrike-stellt-KI-Killswitch-vor-11508930.html"
      },
      {
        "group": "berichterstattung",
        "sourceName": "Heise Online",
        "label": "KubeCon 2026: Die CNCF will KI-Agenten sicherer und effizienter machen",
        "url": "https://www.heise.de/news/KubeCon-2026-Die-CNCF-will-KI-Agenten-sicherer-und-effizienter-machen-11509112.html"
      },
      {
        "group": "hintergrund",
        "sourceName": "Heise Online",
        "label": "KI in der Justiz: Hilfe für Richter oder Risiko für den Rechtsstaat?",
        "url": "https://www.heise.de/news/KI-in-der-Justiz-Hilfe-fuer-Richter-oder-Risiko-fuer-den-Rechtsstaat-11508920.html"
      }
    ],
    "breaking": false,
    "editorsPick": false
  },
  {
    "slug": "openai-gpt-6-cyber-1000-linux-root-luecken-eu-ai-media-platform-pangram-deepfake-erkennung",
    "title": "Offensive Cyber-KI eskaliert: OpenAI enthüllt GPT-6 Cyber nach Fund von 1.000 Linux-Root-Lücken – EU startet Ausschreibung für souveräne KI-Medienplattform & Pangram Image deckt Deepfakes auf",
    "summary": "Die sicherheitspolitische Debatte um autonome Frontier-KI erreicht im November 2026 eine neue Dringlichkeitsstufe: OpenAI hat die spezialisierte Modellreihe „GPT-6 Cyber“ vorgestellt und vermeldet, autonome KI-Agenten hätten in Linux-Systemen fast 1.000 bisher unentdeckte Root-Sicherheitslücken aufgespürt – ein direkter Prüfstein für Cybersicherheit und Systemrisiken nach Artikel 15, 53 und 55 des EU AI Act. Gleichzeitig startet die EU unter Apply AI die Ausschreibung für die „EU AI Media Platform“.",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "AI Safety",
      "Cybersecurity",
      "OpenAI"
    ],
    "sourceName": "Golem.de / OpenAI News / EU Digital Strategy / Heise Online",
    "sourceUrl": "https://www.golem.de/news/mit-ki-agenten-openai-will-in-linux-system-fast-1-000-root-luecken-gefunden-haben-2611-214819.html",
    "publishedAt": "2026-11-06",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Frontier-Risiken: Wenn autonome KI-Agenten fast 1.000 Root-Schwachstellen im Linux-Kernel finden, wird das Risikomanagement nach Art. 55 des EU AI Act zur Überlebensfrage.",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "Golem.de",
        "label": "Mit KI-Agenten: OpenAI will in Linux-System fast 1.000 Root-Lücken gefunden haben",
        "url": "https://www.golem.de/news/mit-ki-agenten-openai-will-in-linux-system-fast-1-000-root-luecken-gefunden-haben-2611-214819.html"
      },
      {
        "group": "berichterstattung",
        "sourceName": "OpenAI News",
        "label": "GPT-6 Cyber: Advancing the frontier of aligned cybersecurity agents",
        "url": "https://openai.com/index/gpt-6-cyber"
      }
    ],
    "breaking": false,
    "editorsPick": false
  },
  {
    "slug": "eu-ai-act-erster-harmonisierter-standard-claude-linux-root-exploit-github-ki-wurm-mistral-large-4-gemini-4-carbon",
    "title": "Meilenstein beim EU AI Act: Erster harmonisierter Standard im Amtsblatt veröffentlicht – Mistral Large 4 erscheint als Open-Weight",
    "summary": "Historischer Schritt für die praktische Umsetzung der europäischen KI-Verordnung: Die Europäische Kommission hat die Referenz auf den ersten harmonisierten Standard zur Unterstützung des EU AI Act im Amtsblatt der Europäischen Union veröffentlicht – Anbieter von Hochrisiko-KI-Systemen erhalten damit erstmals eine rechtssichere technische Konformitätsvermutung nach Artikel 40.",
    "categorySlug": "policy",
    "tags": [
      "EU AI Act",
      "AI Safety",
      "Mistral"
    ],
    "sourceName": "EU Digital Strategy / Heise Online",
    "sourceUrl": "https://digital-strategy.ec.europa.eu/en/library/first-harmonised-standard-supporting-ai-act-published-official-journal",
    "publishedAt": "2026-10-30",
    "aiGenerated": false,
    "humanReviewed": true,
    "editorsNote": "Normungs-Meilenstein: Mit der Veröffentlichung der ersten harmonisierten Norm im EU-Amtsblatt erhalten Entwickler von Hochrisiko-KI erstmals die gesetzliche Konformitätsvermutung (Art. 40).",
    "relatedLinks": [
      {
        "group": "berichterstattung",
        "sourceName": "EU Digital Strategy",
        "label": "First harmonised standard supporting the AI Act published in the Official Journal",
        "url": "https://digital-strategy.ec.europa.eu/en/library/first-harmonised-standard-supporting-ai-act-published-official-journal"
      }
    ],
    "breaking": false,
    "editorsPick": false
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
    "slug": "staying-in-the-loop-measuring-human-oversight-of-agent-mediated-ai-research",
    "title": "Staying in the loop: Measuring human oversight of agent-mediated AI research",
    "summary": "OpenAI measures human oversight in AI research, tracking the decisions Codex makes when designing experiments and how often researchers can identify them.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "Agentic AI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/human-oversight-of-ai-research",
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
    "slug": "how-a-small-wealth-firm-puts-chatgpt-codex-and-dots-to-work",
    "title": "How a small wealth firm puts ChatGPT, Codex, and dots to work",
    "summary": "Abundance Wealth Counselors leverages AI to automate paperwork, build custom tools, and catch issues before they become problems.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "RAG"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/business/customer-stories/abundance-wealth-counselors",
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
