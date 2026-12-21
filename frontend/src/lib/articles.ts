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
    "breaking": true,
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
    "editorsPick": true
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
    "slug": "motorway-handles-30-of-seller-conversations-autonomously-with-elevenagents",
    "title": "Motorway handles 30% of seller conversations autonomously with ElevenAgents",
    "summary": "How Motorway built Hattie, a conversational agent on ElevenAgents that routes seller conversations and hands over to specialists, resolving up to 30% autonomously.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/motorway",
    "publishedAt": "2026-12-14",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "kyiv-2027-ukrainer-baut-strategiespiel-mit-claude-code",
    "title": "Kyiv 2027: Ukrainer baut Strategiespiel mit Claude Code",
    "summary": "Ein Kiewer Entwickler hat in nur 25 Tagen ein Strategiespiel gebaut, in dem man die Stadt vor Luftangriffen schützen muss. Die gehören auch zu seinem Alltag.",
    "categorySlug": "breaking-news",
    "tags": [
      "Anthropic"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Bei-Kyiv-2027-verteidigt-man-die-ukrainische-Hauptstadt-Spiel-entstand-mit-KI-11558753.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "uberwachungskamera-aosu-solarcam-t2-ultra-im-test-lokale-ki-mit-online-zwang",
    "title": "Überwachungskamera Aosu Solarcam T2 Ultra im Test: „Lokale“ KI mit Online-Zwang",
    "summary": "Die Solarcam T2 Ultra bietet starke 4K-Nachtsicht. Der Aosu Cortex verliert aber ohne aktive Internetverbindung seine gesamte lokale KI-Funktionalität.",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/bestenlisten/testbericht/ueberwachungskamera-aosu-solarcam-t2-ultra-im-test-lokale-ki-mit-online-zwang/ytbsvlt?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false,
    "editorsPick": true,
    "editorsNote": "Sehr relevante Entwicklung für das europäische KI-Ökosystem – direkte Leseempfehlung."
  },
  {
    "slug": "heise-opendectcell-so-haben-wir-fritz-dect-treiber-mit-ki-nachgebaut",
    "title": "heise+ | openDECTcell: So haben wir Fritz’ DECT-Treiber mit KI nachgebaut",
    "summary": "KI-Reverse-Engineering von verschlossener Hardware ist derzeit im Trend. Wir haben den Selbstversuch mit DECT auf Fritzboxen gemacht – der etwas eskaliert ist.",
    "categorySlug": "breaking-news",
    "tags": [
      "Hardware"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/hintergrund/openDECTcell-So-haben-wir-Fritz-DECT-Treiber-mit-KI-nachgebaut-11525977.html?wt_mc=rss.red.ho.ho.atom.beitrag_plus.beitrag_plus",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ipo-openai-konnte-anfang-2027-an-die-borse-gehen",
    "title": "IPO: OpenAI könnte Anfang 2027 an die Börse gehen",
    "summary": "Nach Zögern versucht OpenAI wohl, so schnell wie möglich auch an die Börse zu kommen. Anlass könnte der Erfolg von Anthropic sein. (OpenAI, Börse)",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "Anthropic"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/ipo-openai-koennte-anfang-2027-an-die-boerse-gehen-2612-216324.html",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "huawei-vp-china-plant-fur-2027-ki-modelle-mit-zehn-billionen-parametern",
    "title": "Huawei-VP: China plant für 2027 KI-Modelle mit zehn Billionen Parametern",
    "summary": "Auch ohne Nvidia-Hardware sollen chinesische KI-Entwickler den Anschluss zu den USA halten - mit Servern von Huawei. (KI, Nvidia)",
    "categorySlug": "breaking-news",
    "tags": [
      "NVIDIA",
      "Hardware"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/huawei-vp-china-plant-fuer-2027-ki-modelle-mit-zehn-billionen-parametern-2612-216323.html",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "hacking-spieleklassiker-lenken-ki-modelle-von-angriffen-ab",
    "title": "Hacking: Spieleklassiker lenken KI-Modelle von Angriffen ab",
    "summary": "Auch KI-Agenten können zu einer Runde Tetris oder Nethack schwer Nein sagen - wenn man ihnen dafür einen Admin-Key verspricht. (Security, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "Agentic AI",
      "AI Safety"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/hacking-spieleklassiker-lenken-ki-modelle-von-angriffen-ab-2612-216322.html",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "in-2027-apple-could-launch-smart-glasses-and-so-many-iphones",
    "title": "In 2027, Apple could launch smart glasses and so many iPhones",
    "summary": "Apple will mark the 20-year anniversary of the iPhone with a barrage of new products.",
    "categorySlug": "business",
    "tags": [
      "RAG",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/13/next-year-apple-could-launch-smart-glasses-and-so-many-iphones/",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "claude-users-biggest-request-is-ai-safety",
    "title": "Claude users’ biggest request is AI safety",
    "summary": "Anthropic asked 490,074 Claude and Claude Code users about how AI has affected their lives and what they want from the company.",
    "categorySlug": "business",
    "tags": [
      "Anthropic",
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "there-s-more-to-the-ai-viking-slop-that-s-circulating-the-internet",
    "title": "There’s more to the AI viking slop that’s circulating the internet",
    "summary": "These videos echo Viking-inspired imagery that lingers around far-right political movements.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/13/theres-more-to-the-ai-viking-slop-thats-circulating-the-internet/",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks",
    "title": "Researchers found that video games like Tetris can hinder AI cyberattacks",
    "summary": "Researchers identified an unusual tool that could help combat the growing threat of AI-powered cyberattacks.",
    "categorySlug": "business",
    "tags": [
      "AI Safety",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/",
    "publishedAt": "2026-12-13",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "gpt-6-3-astra-openai-wirbt-vor-allem-mit-niedrigeren-kosten-pro-aufgabe",
    "title": "GPT-6.3 Astra: OpenAI wirbt vor allem mit niedrigeren Kosten pro Aufgabe",
    "summary": "OpenAIs neues Spitzenmodell soll bei Terminal-Bench vorn liegen und pro Aufgabe deutlich weniger kosten. Externe Zahlen relativieren den Kostenvorteil.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/GPT-6-3-Astra-OpenAI-wirbt-vor-allem-mit-niedrigeren-Kosten-pro-Aufgabe-11558434.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "getty-verliert-banana-schichtet-roman-staunt-fotonews-der-woche-50-26",
    "title": "Getty verliert, Banana schichtet, Roman staunt – Fotonews der Woche 50/26",
    "summary": "Getty scheitert in London erneut an Stability AI, Nano Banana 3 lernt Ebenen, Canon wehrt KI-Vorwürfe ab – und NASAs Roman liefert erste Gigapixel.",
    "categorySlug": "breaking-news",
    "tags": [
      "EU AI Act"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Getty-verliert-Banana-schichtet-Roman-staunt-Fotonews-der-Woche-50-26-11557935.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "developer-happchen-android-18-observability-ki-modell-fur-agenten-von-grafana",
    "title": "Developer-Häppchen: Android 18 – Observability-KI-Modell für Agenten von Grafana",
    "summary": "Kleine, aber interessante Meldungshäppchen vom News-Buffet zu Eclipse, Android, Postgres, Kotlin, Swift, Grafana, Ember, Kedro, Kyuubi und Amaro.",
    "categorySlug": "breaking-news",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Developer-Haeppchen-Android-18-Observability-KI-Modell-fuer-Agenten-von-Grafana-11556018.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "googles-ki-brillen-erste-tests-sehen-ernsthafte-konkurrenz-fur-meta",
    "title": "Googles KI-Brillen: Erste Tests sehen ernsthafte Konkurrenz für Meta",
    "summary": "Die ersten KI-Brillen von Google und Samsung überzeugen bei Design, Tragekomfort und Technik. Die Datenschutzbedenken bleiben davon unberührt.",
    "categorySlug": "breaking-news",
    "tags": [
      "Google DeepMind",
      "Meta AI",
      "RAG"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Googles-KI-Brillen-Erste-Tests-sehen-ernsthafte-Konkurrenz-fuer-Meta-11558230.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "what-it-actually-takes-to-build-on-the-second-frontier-of-intelligence",
    "title": "What It Actually Takes to Build on the Second Frontier of Intelligence",
    "summary": "How we used LangSmith to cut our agent’s costs by 42% without sacrificing quality.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI",
      "Hardware"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/second-frontier-of-intelligence",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "december-2026-langchain-newsletter-state-of-agent-engineering-findings-and-new-r",
    "title": "December 2026 LangChain Newsletter: State of Agent Engineering findings and new releases",
    "summary": "Top findings from our 2027 State of Agent Engineering report, from 1,100+ agent engineers and executives, plus LangSmith Managed Agents and Engine Goals.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/december-2026-langchain-newsletter",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "november-2026-langchain-newsletter-our-300m-series-c-and-what-s-next-for-agents",
    "title": "November 2026 LangChain Newsletter: Our $300M Series C and what's next for agents",
    "summary": "LangChain raised a $300M Series C led by CapitalG. This month: a live session with Harrison on the future of agents and a new LangChain Academy course on Managed Agents.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "LangChain Blog",
    "sourceUrl": "https://www.langchain.com/blog/november-2026-langchain-newsletter",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "gpt-6-3-astra-astra-hort-zu-und-denkt-langer-nach",
    "title": "GPT-6.3 Astra: Astra hört zu und denkt länger nach",
    "summary": "OpenAIs neues Modell GPT-6.3 Astra soll Audio und Video besser verstehen und technische Arbeiten erleichtern. (OpenAI, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI",
      "EU AI Act"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/gpt-6-3-astra-astra-hoert-zu-und-denkt-laenger-nach-2612-216310.html",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "g-agentic-coding-erst-rausch-dann-rechnung",
    "title": "(g+) Agentic Coding: Erst Rausch, dann Rechnung",
    "summary": "20 Kundenprojekte, Agenten in jeder Pipeline: Die Zeit, die beim Schreiben von Code frei wird, taucht beim Prüfen wieder auf. Was von Agentic Coding übrig bleibt, wenn der Lärm aus den Timelines verschwunden ist. Ein Erfahrungsbericht von Rene Koch (Softwareentwicklung, KI)",
    "categorySlug": "breaking-news",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/agentic-coding-erst-rausch-dann-rechnung-2612-216289.html",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "google-may-have-paused-its-work-with-data-labeling-startup-mercor",
    "title": "Google may have paused its work with data labeling startup Mercor",
    "summary": "The news is ostensibly unrelated to accusations about Mercor's business in China.",
    "categorySlug": "business",
    "tags": [
      "Google DeepMind",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/12/google-may-have-paused-its-work-with-data-labeling-startup-mercor/",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-empl",
    "title": "Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers",
    "summary": "Former OpenAI and Anthropic safety employees are pushing for legislation to slow frontier AI development, citing concerns that competitive pressures inside the labs have undermined efforts to ensure AI safety.",
    "categorySlug": "business",
    "tags": [
      "OpenAI",
      "Anthropic",
      "AI Safety"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "openai-reportedly-sees-major-revenue-slowdown",
    "title": "OpenAI reportedly sees major revenue slowdown",
    "summary": "OpenAI reportedly missed most of its revenue targets in November.",
    "categorySlug": "business",
    "tags": [
      "OpenAI",
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "zoox-co-founder-s-newest-project-is-a-shape-shifting-delivery-robot",
    "title": "Zoox co-founder’s newest project is a shape-shifting delivery robot",
    "summary": "Hyprlabs, the company co-founded by Tim Kentley-Klay, says it's committed to a business model that eliminates delivery fees for customers.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/11/zoox-co-founders-newest-project-is-a-shape-shifting-delivery-robot/",
    "publishedAt": "2026-12-12",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "openai-grundet-erste-tochterfirma-in-festlandchina",
    "title": "OpenAI gründet erste Tochterfirma in Festlandchina",
    "summary": "Eine kleine Handelsfirma in Shanghai soll OpenAIs Lieferkette stützen. Das erste eigene KI-Gerät kommt frühestens Ende Februar 2027.",
    "categorySlug": "breaking-news",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/OpenAI-gruendet-erste-Tochterfirma-in-Festlandchina-11558118.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "lokale-ki-macht-tippen-uberflussig-c-t-3003",
    "title": "Lokale KI macht Tippen überflüssig | c't 3003",
    "summary": "Zwei- bis dreimal schneller als Tippen: c't 3003 hat ausprobiert, welche KI-Diktier-Apps ohne Cloud und Abo wirklich etwas taugen.",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Heise Online",
    "sourceUrl": "https://www.heise.de/news/Lokale-KI-macht-Tippen-ueberfluessig-c-t-3003-11555992.html?wt_mc=rss.red.ho.ho.atom.beitrag.beitrag",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "introducing-gpt-6-3-astra",
    "title": "Introducing GPT‑6.3 Astra",
    "summary": "We’re introducing GPT‑6.3 Astra, our new flagship model for your hardest work.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/introducing-gpt-6-3-astra",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-mozilla-used-gpt-6-cyber-to-find-146-firefox-bugs",
    "title": "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs",
    "summary": "Mozilla reported finding 146 Firefox bugs in about three weeks of testing with GPT-6 Cyber. Its browser engineers assess the findings and review fixes before they reach users.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI",
      "AI Safety"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/business/customer-stories/mozilla-firefox-security",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "easing-power-grid-congestion",
    "title": "Easing power grid congestion",
    "summary": "CANOS-PST and CANOS-Switch help grid operators relieve power grid congestion in milliseconds.",
    "categorySlug": "technisch",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google DeepMind Blog",
    "sourceUrl": "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "introducing-claude-managed-agents-for-amazon-bedrock-preview",
    "title": "Introducing Claude Managed Agents for Amazon Bedrock (preview)",
    "summary": "Claude Managed Agents for Amazon Bedrock is now in preview. Anthropic's managed agent loop runs as an AWS service: model calls run under an IAM role in your account, tools run in an environment you control, and private systems are reached through AgentCore Gateway. We explain how",
    "categorySlug": "technisch",
    "tags": [
      "Anthropic",
      "Agentic AI"
    ],
    "sourceName": "AWS Machine Learning Blog",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "llm-as-a-judge-how-to-evaluate-ai-agents-reliably-at-scale",
    "title": "LLM-as-a-judge: How to evaluate AI agents reliably at scale",
    "summary": "Learn how LLM-as-a-judge scores AI agent conversations at scale, from writing rubrics to validating against human reviewers and improving QA iteratively.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI",
      "AI Safety"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/llm-as-a-judge",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "build-with-elevenlabs-in-rust-go-java-c-ruby-and-php",
    "title": "Build with ElevenLabs in Rust, Go, Java, C#, Ruby, and PHP",
    "summary": "The ElevenLabs API's new official SDKs for Rust, Go, Java, C#, Ruby, and PHP, generated from the same OpenAPI spec as the Python and TypeScript SDKs.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/sdks-rust-go-java-csharp-ruby-php",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "accelerating-protection-against-post-quantum-attacks",
    "title": "Accelerating protection against post-quantum attacks",
    "summary": "Hybrid post-quantum key exchange now protects connections to ElevenAPI, ElevenCreative, and ElevenAgents phone lines that carry customers' voice data",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/post-quantum",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "elevenlabs-debuts-its-first-compilation-album-composed-entirely-of-voices-restor",
    "title": "ElevenLabs debuts its first compilation album composed entirely of voices restored by AI",
    "summary": "ElevenLabs releases Impact Album, Volume 1 on ElevenMusic, with seven artists singing in voices restored or created by AI after voice loss.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/impact-album",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "unicredit-clients-accept-offers-tailored-by-elevenlabs-ai-agents-more-than-three",
    "title": "UniCredit clients accept offers tailored by ElevenLabs AI agents more than three times the bank's target",
    "summary": "UniCredit's AI agents on ElevenAgents answer client questions in its mobile app, and clients accept their offers over three times as often as planned.",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "ElevenLabs Blog",
    "sourceUrl": "https://elevenlabs.io/blog/unicredit",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "swarms-solos-messageboards-and-artifactory-when-does-it-help-to-let-a-swarm-talk",
    "title": "Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/training-swarms-part-2",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "petabyte-scale-streaming-copy-from-amazon-s3-to-hugging-face-buckets",
    "title": "Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "tools",
    "tags": [
      "Hugging Face"
    ],
    "sourceName": "Hugging Face Blog",
    "sourceUrl": "https://huggingface.co/blog/hf-s3ream",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "trace-act-us-abgeordnete-wollen-meldepflicht-fur-ki-modelle-aus-china",
    "title": "Trace Act: US-Abgeordnete wollen Meldepflicht für KI-Modelle aus China",
    "summary": "Zwei US-Abgeordnete wollen offene KI-Modelle aus China nur noch gegen Registrierung freigeben. Das träfe etwa Qwen von Alibaba. (KI, Datenschutz)",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Golem.de",
    "sourceUrl": "https://www.golem.de/news/trace-act-us-abgeordnete-wollen-meldepflicht-fuer-ki-modelle-aus-china-2612-216306.html",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "spacex-is-building-a-64-foot-wall-around-its-data-center-will-it-stop-complaints",
    "title": "SpaceX is building a 64-foot wall around its data center. Will it stop complaints?",
    "summary": "SpaceX's Colossus data centers have been the target of lawsuits claiming they're noise nuisances. Maybe a wall will fix things?",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/11/spacex-is-building-a-64-foot-wall-around-its-data-centers-will-it-stop-complaints/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers",
    "title": "SpaceX-inspired heat pump startup raises $320M to cool data centers",
    "summary": "Karman claims that its HPU, which can move 10 megawatts of heat, can replace five conventional chillers while using 10% less power.",
    "categorySlug": "business",
    "tags": [
      "Hardware"
    ],
    "sourceName": "TechCrunch – Artificial Intelligence",
    "sourceUrl": "https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "spacex-colossus-3-anthropic-r-d-accelerates-gemini-transcribe-1",
    "title": "SpaceX Colossus 3, Anthropic R&D accelerates, Gemini Transcribe 1 ️",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "breaking-news",
    "tags": [
      "Google DeepMind",
      "Anthropic"
    ],
    "sourceName": "TLDR AI",
    "sourceUrl": "https://tldr.tech/ai/2026-12-11",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "ai-debates-debunked",
    "title": "AI debates debunked",
    "summary": "Be prepared for the questions around the holidays",
    "categorySlug": "breaking-news",
    "tags": [
      "KI News"
    ],
    "sourceName": "Ben's Bites",
    "sourceUrl": "https://www.bensbites.com/p/ai-debates-debunked",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "materialized-writes-optimistic-concurrency-for-bulk-updates",
    "title": "Materialized writes: optimistic concurrency for bulk updates",
    "summary": "How Pinecone speculatively pre-materializes filtered mutations to raise default write limits 4x while keeping writes atomic and in order.",
    "categorySlug": "technisch",
    "tags": [
      "KI News"
    ],
    "sourceName": "Pinecone Blog",
    "sourceUrl": "https://www.pinecone.io/blog/materialized-writes/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings",
    "title": "10 years: From a landmark paper to one million AI eye screenings",
    "summary": "Health & Bioscience",
    "categorySlug": "research",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google Research Blog",
    "sourceUrl": "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/",
    "publishedAt": "2026-12-11",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "investing-in-san-francisco",
    "title": "Investing in San Francisco",
    "summary": "OpenAI is committing up to $100 million in loans to the Housing Accelerator Fund. The goal is to help stalled housing projects in San Francisco break ground.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/investing-in-san-francisco-housing",
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "honoring-human-rights-defenders",
    "title": "Honoring human rights defenders",
    "summary": "On Human Rights Day, OpenAI shares resources for human rights defenders who use AI. Learn how to secure your account, manage data, and report concerns.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/honoring-human-rights-defenders",
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "additional-privacy-information-for-australian-users",
    "title": "Additional privacy information for Australian users",
    "summary": "Learn what personal information OpenAI’s computer programs may use to manage accounts and personalise services for Australian users.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/policies/au-privacy-information",
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "reconstructing-molecular-structures-with-ai",
    "title": "Reconstructing molecular structures with AI",
    "summary": "OpenAI and Ligo Biosciences built CryoAnalysisBench to test AI on 100 cryo-EM tasks. GPT-6.2 Astra matched expert results on some simpler molecular structures.",
    "categorySlug": "technisch",
    "tags": [
      "OpenAI"
    ],
    "sourceName": "OpenAI News",
    "sourceUrl": "https://openai.com/index/reconstructing-molecular-structures-with-ai",
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "accurate-robust-transcription-for-real-world-audio",
    "title": "Accurate, robust transcription for real-world audio",
    "summary": "(Keine Zusammenfassung verfügbar – Originalquelle prüfen.)",
    "categorySlug": "technisch",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google DeepMind Blog",
    "sourceUrl": "https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/",
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "alphafold-kinome-mapping-the-internal-wiring-of-the-cell",
    "title": "AlphaFold Kinome: Mapping the internal wiring of the cell",
    "summary": "AlphaFold Kinome uses 3D protein structure to map how cells send signals across six species.",
    "categorySlug": "technisch",
    "tags": [
      "Google DeepMind"
    ],
    "sourceName": "Google DeepMind Blog",
    "sourceUrl": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
    "publishedAt": "2026-12-10",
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
    "publishedAt": "2026-12-10",
    "aiGenerated": false,
    "humanReviewed": false
  },
  {
    "slug": "how-jamf-built-an-agentic-ai-assistant-with-amazon-bedrock-agentcore",
    "title": "How Jamf built an agentic AI assistant with Amazon Bedrock AgentCore",
    "summary": "Jamf built a production agentic AI assistant on AWS that lets IT administrators query their Apple device fleet in natural language. This post walks through how Jamf built, migrated, and scaled it using Amazon Bedrock, Strands Agents SDK, and Amazon Bedrock AgentCore, with the mul",
    "categorySlug": "technisch",
    "tags": [
      "Agentic AI"
    ],
    "sourceName": "AWS Machine Learning Blog",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/how-jamf-built-an-agentic-ai-assistant-with-amazon-bedrock-agentcore/",
    "publishedAt": "2026-12-10",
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
