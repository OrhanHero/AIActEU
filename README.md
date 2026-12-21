# AIActEU — European AI Intelligence & EU AI Act Compliance Research Framework

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI Pipeline](https://github.com/OrhanHero/AIActEU/actions/workflows/ci.yml/badge.svg)](https://github.com/OrhanHero/AIActEU/actions/workflows/ci.yml)
[![EU AI Act](https://img.shields.io/badge/Regulation-EU%202024%2F1689-1d4ed8.svg)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
[![Live Platform](https://img.shields.io/badge/Platform-aiacteu.de-0ea5e9.svg)](https://aiacteu.de)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0004--6323--3562-A6CE39.svg)](https://orcid.org/0009-0004-6323-3562)
[![ResearchGate](https://img.shields.io/badge/ResearchGate-Preprint-00CCBB.svg)](https://www.researchgate.net/publication/419630584_Operationalizing_the_EU_AI_Act_Regulation_EU_20241689_in_SMEs_and_Tax_Advisory_Practices_A_Deterministic_Baseline_and_Evaluation_Framework_for_Agentic_LLM_Workflows)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25471316.svg)](https://doi.org/10.5281/zenodo.25471316)

An open-source **applied research prototype, compliance engine, and regulatory intelligence platform** investigating the practical implementation and methodical evaluation of the **European Union Artificial Intelligence Act (Regulation (EU) 2024/1689)** and agentic LLM workflows in small and medium-sized enterprises (SMEs / KMU) as well as tax and management advisory practices.

> **Live Platform**: [aiacteu.de](https://aiacteu.de) · **Research Explorer**: [aiacteu.de/forschung](https://aiacteu.de/forschung) · **Working Paper**: [`PDF`](docs/AIActEU_Working_Paper_v1.0.pdf) / [`MD`](docs/WORKING_PAPER.md) / [ResearchGate](https://www.researchgate.net/publication/419630584_Operationalizing_the_EU_AI_Act_Regulation_EU_20241689_in_SMEs_and_Tax_Advisory_Practices_A_Deterministic_Baseline_and_Evaluation_Framework_for_Agentic_LLM_Workflows) · **One-Page Exposé (DE)**: [`PDF`](docs/AIActEU_Research_Expose_v1.0.pdf) · **Dataset (32 Cases)**: [`benchmarks/sme_compliance_eval_v1.json`](benchmarks/sme_compliance_eval_v1.json) · **Citation**: [`CITATION.cff`](CITATION.cff)

## Research Artifacts

| Artifact | Path / Link | Description |
|---|---|---|
| **Working Paper v1.0 (PDF & MD)** | [`AIActEU_Working_Paper_v1.0.pdf`](docs/AIActEU_Working_Paper_v1.0.pdf) · [`WORKING_PAPER.md`](docs/WORKING_PAPER.md) | Publication-ready academic paper (EN/DE, 9 pp.), EU AI Act background, research gap, metrics, baseline findings, and OpenAI/local evaluation agenda |
| **One-Page Research Exposé (DE)** | [`AIActEU_Research_Expose_v1.0.pdf`](docs/AIActEU_Research_Expose_v1.0.pdf) | Neutral 1-page A4 German research overview (problem statement, research gap vs. 2024–2026 benchmarks, RQ1–RQ3, baseline KPIs, roadmap & core references) |
| **Benchmark Dataset (v1.0.0)** | [`benchmarks/sme_compliance_eval_v1.json`](benchmarks/sme_compliance_eval_v1.json) | 32 anonymized SME, controlling & tax-advisory cases across 4 sectors, 4 risk tiers & Art. 6(3) derogation edge cases |
| **Baseline Evaluation Report** | [`docs/results/BASELINE_EVAL_REPORT.md`](docs/results/BASELINE_EVAL_REPORT.md) | Deterministic rule-engine baseline: **100.00 % Accuracy**, **Macro-F1 1.0000**, **Mean Article Jaccard 0.8594**, 4×4 confusion matrix |
| **Interactive Research Explorer** | [aiacteu.de/forschung](https://aiacteu.de/forschung) | Filterable web explorer for all 32 cases, confusion matrix, and 5 prompting strategies |
| **Statistical Evaluation Engine** | [`aiact/benchmark.py`](aiact/benchmark.py) | Precision/Recall/Macro-F1, Jaccard article overlap, case-specific RAG retrieval, genuine two-pass `agentic_verifier`, `--unstructured` prose mode, OpenAI + local `openai_compatible` adapter & McNemar comparison |
| **ResearchGate Preprint** | [Preprint v1.0 ↗](https://www.researchgate.net/publication/419630584_Operationalizing_the_EU_AI_Act_Regulation_EU_20241689_in_SMEs_and_Tax_Advisory_Practices_A_Deterministic_Baseline_and_Evaluation_Framework_for_Agentic_LLM_Workflows) | Indexed Working Paper v1.0 linked to Zenodo DOI `10.5281/zenodo.25471316` with 31 auto-linked references ([Author Profile](https://www.researchgate.net/profile/Orhan-Kahraman-2)) |
| **Verified Bibliography (35 Entries)** | [`docs/references.bib`](docs/references.bib) | International & German (DACH) peer-reviewed literature across EU AI Act governance, automated compliance benchmarks (2024–2026), tax advisory, controlling, Legal-NLP & RAG/agentic prompting |

---

## Research Focus & Methodology

### English Overview

**AIActEU** serves as an applied research artifact at the intersection of **Business Administration (Taxation, Controlling & Corporate Planning)**, **Digital Business Models**, and **AI Governance**. The project investigates how regulatory mandates under Regulation (EU) 2024/1689 can be translated into transparent, auditable, and economically viable workflows for SMEs and professional advisory firms:

1. **Knowledge-Intensive Analysis, Compliance & Planning Processes in SMEs and Advisory Practices**
   - Examines how AI-assisted workflows support recurring analysis, corporate planning, controlling, and regulatory review tasks in SMEs as well as tax and management consulting firms (*Steuer- und Unternehmensberatungen*).
   - Investigates human-in-the-loop oversight patterns (Art. 14 EU AI Act) required when deploying LLMs in high-accountability business domains.

2. **Systematic Assessment of Regulatory (EU AI Act) & Business Requirements for SMEs**
   - Maps horizontal risk tiers (Title II Prohibited AI, Annex III High-Risk Systems, Art. 50 Transparency Obligations, Art. 51–55 GPAI Duties, and Art. 111 Transition Deadlines) to operational software and documentation artifacts.
   - Evaluates compliance overhead, role-specific obligations (*Provider* vs. *Deployer*), and documentation schemas (Annex IV technical documentation, AI-SBOM / dataset lineage) from an SME feasibility perspective.

3. **Methodical Evaluation & Benchmarking of Prompting Strategies, LLMs & Agentic Workflows**
   - Establishes structured criteria for evaluating LLMs, prompting patterns, and multi-step agentic pipelines along four core dimensions:
     - **Auditability & Traceability (*Nachvollziehbarkeit*)**: Explicit separation of primary sources, automated extraction, and human verification.
     - **Factual Precision (*Präzision*)**: Tracking frontier and open-weight model capabilities, latency, and cost efficiency via independent benchmarks.
     - **Source Integrity (*Quellenintegrität*)**: Strict linkage to verifiable primary sources (official EU publications, research preprints, vendor disclosures) without unverified claims.
     - **Regulatory Conformity (*Rechtskonformität*)**: Explicit labeling of AI-assisted outputs under Art. 50 EU AI Act and clear separation between informational source status and formal legal conformity assessments.

### Deutsche Zusammenfassung (Forschungsfokus)

**AIActEU** verbindet betriebswirtschaftliche Fragestellungen (Steuerberatung, Unternehmensplanung/Controlling, digitale Geschäftsmodelle) mit der praxisnahen Umsetzung und Evaluierung der europäischen KI-Verordnung (**EU AI Act, Verordnung (EU) 2024/1689**):

* **Wissensintensive Prozesse in KMU & Kanzleien**: Untersuchung KI-gestützter Analyse-, Compliance- und Planungsprozesse in Unternehmen sowie Steuer- und Unternehmensberatungen unter Wahrung menschlicher Aufsicht (Art. 14).
* **Regulatorische & betriebswirtschaftliche Systematisierung**: Strukturierte Aufbereitung von Risikoklassen, Anbieter- und Betreiberpflichten (Art. 5, 9–15, 26–27, 50, 51–55, 111) sowie Dokumentationsanforderungen für KMU.
* **Methodische Evaluierung von LLMs & agentischen Workflows**: Systematische Bewertung von Prompting-Strategien, Sprachmodellen und agentischen Pipelines hinsichtlich Nachvollziehbarkeit, Präzision, Quellenintegrität und Rechtskonformität.

---

## Positioning & Research Gap (vs. Existing EU AI Act Benchmarks)

Recent research (2024–2026) has introduced notable automated EU AI Act benchmarks and compliance systems. **AIActEU** complements these efforts by targeting a distinct **SME, controlling, and tax-advisory research gap**:

| Framework / Paper | Evaluation Target | Domain & Language | Art. 6(3) & Jaccard Precision | SME Economics / Local Deployment |
|---|---|---|---|---|
| **COMPL-AI** (Guldimann et al., 2024 · [`arXiv:2410.07959`](https://arxiv.org/abs/2410.07959)) | Foundation models (GPAI properties) | Generic benchmarks (EN) | No | No |
| **AIReg-Bench** (Marino et al., 2025 · [`arXiv:2510.01474`](https://arxiv.org/abs/2510.01474)) | Compliance violation detection | Tech docs (EN, generic) | No explicit focus | No |
| **Galli et al.** (2025 · [`10.1016/j.clsr.2025.106230`](https://doi.org/10.1016/j.clsr.2025.106230)) | Norm extraction (LLM + KG) | EU AI Act text (EN) | No | No |
| **EUROCOMPLY** (Ameur et al., 2026 · [`10.1109/mcom.001.2500366`](https://doi.org/10.1109/mcom.001.2500366)) | Zero-touch agentic auditing | Enterprise / Telecom (EN) | No | No |
| **Finck** (2026 · [`arXiv:2606.18158`](https://arxiv.org/abs/2606.18158)) | Doctrinal EU legal reasoning | Legal doctrine (EN) | Partial (legal focus) | No |
| **AIActEU (this repo)** | **Use-case classification & 5 prompting/verifier strategies** | **SME, Controlling & Tax Advisory (DE/EN)** | **Yes (5 Art. 6(3) edge cases + Article Jaccard)** | **Yes (Cloud API & local Open-Weights / GDPR)** |

* **Domain gap (DACH SMEs & Tax Advisory):** First open, bilingual (DE/EN) EU AI Act benchmark grounded in recurring business-planning, controlling, HR/SME, and tax-advisory workflows.
* **Over-classification gap (Art. 6(3) & Jaccard):** Explicitly tests preparatory/procedural Art. 6(3) derogation boundaries and scores set-level article Jaccard similarity alongside Macro-F1 so over-citation is penalized instead of hidden by recall-only metrics.
* **Deployment & confidentiality gap:** Designed to evaluate both cloud frontier models and GDPR- / § 57 StBerG-compliant local open-weight models in `--unstructured` prose-only mode.

---

## Repository Architecture

The repository combines a Python compliance toolkit, a primary-source ingestion pipeline, and a static-exported Next.js research and intelligence portal:

| Directory / File | Role & Scope |
|---|---|
| `aiact/` | Python compliance engine (`RiskClassifier`, `GPAIEvaluator`, `SBOMGenerator`, CLI `aiact-check`) for rule-based EU AI Act risk tiering and AI-SBOM generation. |
| `tests/` | Automated unit tests (`pytest`) validating risk classification logic and SBOM generation (`test_compliance.py`, `test_sbom.py`). |
| `frontend/` | Next.js web platform powering [aiacteu.de](https://aiacteu.de): Intelligence Dashboard, Interactive EU AI Act Compliance Center (`/compliance`), Annex III Self-Audit Playground (`/audit`), Model Transparency Register (`/verzeichnis`), and Benchmark Matrix (`/ki-analyse`). |
| `scripts/` | Automated feed verification (`verify-sources.mjs`), primary-source ingestion (`ingest.mjs`), and frontend dataset synchronization (`update-frontend-articles.mjs`). |
| `data/` | Structured JSON registries for verified primary sources (`sources.json`), editorial lead dossiers (`featured.json`), benchmarks (`benchmarks.json`), research publications (`publications.json`), and tooling (`tools-directory.json`). |
| `docs/` & Root `.md` | Architecture ([`ARCHITECTURE.md`](ARCHITECTURE.md)), compliance methodology ([`COMPLIANCE.md`](COMPLIANCE.md)), editorial verification policy ([`EDITORIAL_POLICY.md`](EDITORIAL_POLICY.md)), and project roadmap ([`PROJEKTPLAN.md`](PROJEKTPLAN.md)). |

---

## Key Capabilities

* **Risk Tier Assessment Engine (`aiact`)**: Evaluates AI system profiles against Regulation (EU) 2024/1689 risk tiers (Title II, Annex III, Art. 50) and outputs applicable statutory obligations.
* **GPAI & AI-SBOM Generator**: Structures Article 53 training data provenance summaries and machine-readable JSON audit reports.
* **Interactive Compliance Center & Self-Audit UI**: Role-filtered obligation matrix (*Provider* vs. *Deployer*), regulatory timeline monitor, and browser-based Annex III risk classifier.
* **Verified Primary-Source Intelligence Pipeline**: Continuous monitoring of European regulatory bodies, research feeds, and technical disclosures with explicit source-trust badges (*Primärquelle*, *Verifiziert*, *KI-Analyse*).

---

## Quick Start

### Prerequisites
* Python >= 3.11 (for the `aiact` compliance package & test suite)
* Node.js >= 20 (for the `scripts/` ingestion pipeline and `frontend/` Next.js app)

### 1. Python Compliance Toolkit (`aiact`)

```bash
git clone https://github.com/OrhanHero/AIActEU.git
cd AIActEU
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -e ".[dev]"
```

Run the CLI audit check, GPAI evaluation, AI-SBOM generator, or reproducible SME & advisory evaluation harness (Scenarios A–D):

```bash
aiact-check --output report.json
aiact-check --evaluate-gpai --output gpai-report.json
aiact-check --generate-sbom --output sbom.json
aiact-check --run-sme-eval --output sme-eval-report.json
aiact-check --run-benchmark --output docs/results/baseline_eval_v1.json --markdown-out docs/results/BASELINE_EVAL_REPORT.md
```

Run the 32-case benchmark live against an OpenAI model, a **local OpenAI-compatible runtime** (Ollama, LM Studio, vLLM), or compare multiple runs with pairwise McNemar tests:

```bash
# OpenAI API (requires OPENAI_API_KEY)
export OPENAI_API_KEY="sk-..."
python -m aiact.cli --run-benchmark --adapter openai --unstructured --strategy rag_grounded --model gpt-4o-mini --output results_openai.json --markdown-out report_openai.md

# Local open-weight model via Ollama / LM Studio / vLLM (no cloud key needed)
python -m aiact.cli --run-benchmark --adapter openai_compatible --base-url http://localhost:11434/v1 --unstructured --strategy agentic_verifier --model qwen2.5:14b --output results_local.json --markdown-out report_local.md

# Compare two or more benchmark reports (summary table + McNemar chi2)
python -m aiact.cli --compare docs/results/baseline_eval_v1.json results_local.json --output comparison.json --markdown-out comparison.md
```

> **Note:** `--strategy agentic_verifier` executes **two genuine LLM calls per case** (Pass 1 draft → Pass 2 independent statutory check against Art. 5, Annex III, Art. 6(3), Art. 27, and Art. 50) and logs per-case latency, prompt/completion tokens, and `verifier_revision_rate`.

Use the Python API directly:

```python
from aiact import RiskClassifier, ModelProfile

profile = ModelProfile(
    domain="recruitment_and_hr",
    autonomous_decision_making=True,
    biometric_identification=False,
)

classifier = RiskClassifier()
assessment = classifier.evaluate(profile)

print(f"Assigned Risk Tier: {assessment.risk_tier}")
print(f"Applicable Articles: {assessment.mandatory_articles}")
```

Run the test suite:

```bash
pytest
```

### 2. Web Platform & Ingestion Pipeline (`frontend/` & `scripts/`)

```bash
node scripts/verify-sources.mjs
node scripts/ingest.mjs
node scripts/update-frontend-articles.mjs

cd frontend
npm install
npm run build
```

---

## Research & Engineering Roadmap

- [x] Initial regulatory taxonomy mapping for Regulation (EU) 2024/1689
- [x] Annex III High-Risk classification engine (`aiact`) & interactive `/audit` web playground
- [x] General-Purpose AI (GPAI) Article 53 transparency register & AI-SBOM generator
- [x] Automated primary-source verification & Art. 50 transparency labeling pipeline (`aiacteu.de`)
- [x] Role-based EU AI Act Compliance Center (*Provider* vs. *Deployer*) & statutory deadline monitor
- [x] Structured evaluation harness (`aiact/evaluator.py`, `--run-sme-eval`) for comparing EU AI Act classifications across SME & tax-advisory reference scenarios (Scenarios A–D)
- [x] 32-case anonymized SME benchmark dataset (`benchmarks/sme_compliance_eval_v1.json`), deterministic baseline report (`docs/results/BASELINE_EVAL_REPORT.md`), Working Paper PDF (`docs/AIActEU_Working_Paper_v1.0.pdf`), verified bibliography (`docs/references.bib`), and Zenodo DOI archival ([`10.5281/zenodo.25471316`](https://doi.org/10.5281/zenodo.25471316))
- [ ] Phase 2 empirical multi-model LLM evaluation (`--adapter openai --unstructured`) across frontier and reasoning models
- [ ] Standardized SME/advisory compliance templates (Annex IV technical documentation & Art. 27 FRIA checklists)

---

## Academic Context & Author

* **Author & Maintainer**: Orhan Kahraman
* **ORCID**: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562) · **ResearchGate**: [Orhan Kahraman](https://www.researchgate.net/profile/Orhan-Kahraman-2)
* **Role**: Undergraduate Student (B.A. Business Administration – Specialization: Taxation / *Steuerberatung*, 5th Semester) & Open-Source Developer
* **Academic Affiliation**: IU International University of Applied Sciences (*IU Internationale Hochschule*)
* **Research Field**: Business Administration (Taxation / *Steuerberatung*), Corporate Planning & Controlling (*Unternehmensplanung & Controlling*), Digital Business Models (*Digitale Geschäftsmodelle*), and EU AI Act & AI Regulation
* **Academic Contact**: [orhan.kahraman@iu-study.org](mailto:orhan.kahraman@iu-study.org) · **Project Contact**: [info@aiacteu.de](mailto:info@aiacteu.de)

---

## How to Cite

If you reference this repository, its regulatory taxonomy, or its evaluation methodology in academic or applied work, please use the metadata provided in [`CITATION.cff`](CITATION.cff) or the following BibTeX entry:

```bibtex
@software{kahraman2026aiacteu,
  author       = {Kahraman, Orhan},
  title        = {{AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance}},
  year         = {2026},
  version      = {1.0.1},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25471316},
  url          = {https://doi.org/10.5281/zenodo.25471316},
  license      = {MIT}
}
```

> **Concept DOI (always resolves to the latest version):** [`10.5281/zenodo.25471315`](https://doi.org/10.5281/zenodo.25471315)

---

## Contributing, Security & License

* **Contributing**: See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
* **Security**: For responsible vulnerability disclosure, see [SECURITY.md](SECURITY.md).
* **License**: Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.
