# Operationalizing the EU AI Act (Regulation (EU) 2024/1689) in SMEs and Tax Advisory Practices: A Deterministic Baseline and Evaluation Framework for Agentic LLM Workflows

**Working Paper · Version 1.0 · December 2026**  
**Author**: Orhan Kahraman · **ORCID**: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562) · **DOI**: [10.5281/zenodo.25471316](https://doi.org/10.5281/zenodo.25471316) (Concept DOI: [10.5281/zenodo.25471315](https://doi.org/10.5281/zenodo.25471315))  
**Affiliation**: B.A. Business Administration (Specialization: Taxation / *Steuerberatung*, 5th Semester), IU International University of Applied Sciences (*IU Internationale Hochschule*)  
**Contact**: [orhan.kahraman@iu-study.org](mailto:orhan.kahraman@iu-study.org) · **Project**: [aiacteu.de](https://aiacteu.de) · **Repository**: [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU)  
**License**: MIT License  

---

## Abstract (English)

The European Union Artificial Intelligence Act (**Regulation (EU) 2024/1689**) introduces legally binding horizontal risk tiers, technical documentation requirements (Annex IV), fundamental rights impact assessments (Art. 27), procedural derogations (Art. 6(3)–(4) & Art. 49(2)), transparency obligations (Art. 50), and general-purpose AI (GPAI) provenance duties (Art. 51–55). While large enterprises rely on dedicated legal and compliance departments, small and medium-sized enterprises (SMEs / *KMU*) and tax or management advisory practices (*Steuer- und Unternehmensberatungen*) face substantial implementation costs when adopting large language models (LLMs) and agentic workflows in planning, controlling, and client advisory tasks.

This working paper introduces **AIActEU**, an open-source research framework and empirical evaluation benchmark comprising: (1) an extensible EU AI Act risk classification and AI-SBOM engine (`aiact`), (2) a **32-case anonymized benchmark dataset** (`benchmarks/sme_compliance_eval_v1.json`) covering four SME/advisory sectors, four statutory risk tiers, and explicit **Article 6(3) derogation edge cases**, (3) a statistical evaluation harness (`aiact/benchmark.py`) supporting five structured prompting strategies, an `--unstructured` prose-only mode, and a live OpenAI API adapter, and (4) a deterministic baseline report establishing transparent reference metrics prior to large-scale empirical LLM comparisons.

In the deterministic baseline run (`baseline_eval_v1.json`), the rule engine achieves **100.00 % risk-tier accuracy** (32/32 cases, **Macro-F1 = 1.0000**) and **100.00 % article containment rate**, alongside a **mean article Jaccard index of 0.8594**. The Jaccard divergence originates exclusively from the six *prohibited* (Art. 5) cases, where the backwards-compatible rule engine conservatively includes Annex III oversight articles (`Article 9`, `10`, `14`) in addition to `Article 5` (per-case Jaccard `0.25`), while all 26 non-prohibited cases — including all Article 6(3) derogation edge cases — reach Jaccard `1.00`. This illustrates why *both* containment and set-level precision metrics are essential when evaluating compliance assistants against over-classification.

---

## Zusammenfassung (Deutsch)

Die europäische KI-Verordnung (**Verordnung (EU) 2024/1689 / EU AI Act**) stellt kleine und mittlere Unternehmen (KMU) sowie Steuer- und Unternehmensberatungen vor erhebliche organisatorische und methodische Anforderungen bei der Einführung von Sprachmodellen (LLMs) und agentischen Workflows in Controlling, Unternehmensplanung und Mandantenberatung.

Dieses Working Paper beschreibt das offene Forschungsframework **AIActEU**: eine deterministische Klassifikations- und AI-SBOM-Engine (`aiact`) inkl. **Art.-6(3)-Ausnahmelogik**, einen anonymisierten **32-Fälle-Referenzdatensatz** (`benchmarks/sme_compliance_eval_v1.json`) über vier Sektoren und vier Risikoklassen, eine statistische Evaluierungs-Engine (`aiact/benchmark.py`) mit fünf Prompting-Strategien, **`--unstructured`-Freitext-Modus** und optionalem OpenAI-API-Adapter sowie reproduzierbare Baseline-Kennzahlen (**Accuracy 100,00 %**, **Macro-F1 1,0000**, **Article Containment 100,00 %**, **Mean Article Jaccard 0,8594**).

---

## 1. Introduction & Problem Statement

Knowledge-intensive advisory firms and SMEs are adopting LLMs to automate document pre-screening, management reporting (*BWA-Abweichungsanalysen*), regulatory briefings, and financial planning support. Unlike generic consumer applications, these workflows operate under high professional accountability: inaccurate statutory citations, silent model hallucinations, or unauthorized automated decisions carry legal, financial, and reputational liability.

At the same time, Regulation (EU) 2024/1689 imposes staggered compliance deadlines spanning **2 February 2025** (prohibited practices, Art. 5), **2 August 2025** (GPAI governance, Art. 51–55), **2 August 2026** (transparency obligations, Art. 50), **2 December 2026** (legacy transition checkpoints, Art. 111), and **2 August 2027** (full applicability of Annex III high-risk obligations). Practitioners in SMEs therefore need *reproducible, auditable, and economically viable* evaluation workflows rather than ad-hoc prompting.

---

## 2. Regulatory & Business-Administration Background

From a business-administration perspective (*Steuerberatung*, *Controlling*, *Unternehmensplanung*, and *Digitale Geschäftsmodelle*), EU AI Act compliance translates into measurable governance and transaction costs tied directly to the system's assigned risk tier:

| Risk Tier | Statutory Basis | Representative SME / Advisory Examples | Core Operational Duties |
|---|---|---|---|
| **Prohibited** (`prohibited`) | Title II, Article 5 | Workplace emotion recognition (Art. 5(1)(f)), biometric categorization of sensitive traits (Art. 5(1)(g)), social scoring (Art. 5(1)(c)), untargeted facial scraping (Art. 5(1)(e)), subliminal manipulation | Deployment prohibited in the EU |
| **High-Risk** (`high_risk`) | Annex III, Articles 9–15 (+ Art. 27 FRIA where triggered) | Creditworthiness scoring (point 5(b)), insurance risk pricing (point 5(c)), essential public services (point 5(a)), CV screening & worker management (point 4), critical infrastructure (point 2) | Risk management, data governance, logging (Art. 12), human oversight (Art. 14), technical documentation (Annex IV), optional FRIA (Art. 27) |
| **Art. 6(3) Exception** | Article 6(3)–(4) & Article 49(2) | Narrow procedural/preparatory helpers inside Annex III domains (e.g., PDF formatting checks, typo detection, neutral scheduling drafts) without material decision impact | Documented derogation assessment (Art. 6(4)) & EU database registration (Art. 49(2)), plus Art. 50 if generative |
| **Limited / Transparency** (`limited_transparency`) | Title IV, Article 50 | Client-facing chatbots, tax-update briefing generators, management reporting drafts, synthetic media | Clear interaction disclosure & machine-readable labeling |
| **Minimal** (`minimal`) | Title IV / Recital 94 | Deterministic invoice OCR with manual approval, classical cashflow forecasting, spam filtering, predictive maintenance | No additional high-risk conformity duties |

---

## 3. Research Questions & Methodological Design

* **RQ1 (Process & Controlling Integration)**: Which recurring analytical, planning, and compliance tasks in SMEs and tax/management advisory practices benefit measurably from agentic LLM workflows while maintaining verifiable human oversight (Art. 14)?
* **RQ2 (Regulatory Operationalization for SMEs)**: How can statutory obligations under Regulation (EU) 2024/1689 (including Art. 6(3) derogations and Art. 27 FRIA triggers) be translated into lightweight, machine-readable technical artifacts (`aiact` CLI, JSON audit reports, AI-SBOMs) viable for SMEs without dedicated legal departments?
* **RQ3 (Methodical LLM & Prompting Evaluation)**: How do five structured prompting strategies perform across frontier and open-weight LLMs — both with structured profiles and in prose-only (`--unstructured`) mode — with respect to **classification accuracy**, **Macro-F1**, **article-set Jaccard similarity**, and **hallucination/over-classification rates**?

### 3.1 Five Prompting Strategies (`aiact/benchmark.py`)

1. `zero_shot`: Direct task instruction without exemplars or statutory text.
2. `few_shot`: One canonical SME exemplar per EU AI Act risk tier preceding the target case.
3. `schema_constrained`: Strict JSON schema contract (`predicted_tier`, `predicted_articles`, `rationale`).
4. `rag_grounded`: Explicit Regulation (EU) 2024/1689 statutory digest (incl. Art. 5, Art. 6(3)–(4), Art. 49(2), Annex III, Art. 27, Art. 50) supplied directly inside the prompt context.
5. `agentic_verifier`: Two-pass instruction enforcing draft classification followed by an Annex III / Art. 5 and minimal-risk over-classification check.

With **`--unstructured`**, all pre-encoded `ModelProfile` boolean flags are omitted from the prompt so evaluated LLMs must infer risk tiers and statutory articles purely from bilingual prose descriptions.

---

## 4. Benchmark Dataset Specification (`sme_compliance_eval_v1.json`)

The versioned benchmark dataset (`v1.0.0`, MIT license) contains **32 anonymized, synthetic cases** (`CASE-01` through `CASE-32`), evenly distributed across four sectors (8 cases each):

| Sector | Cases | Prohibited | High-Risk | Limited Transparency | Minimal |
|---|---:|---:|---:|---:|---:|
| **Steuerberatung & Kanzlei** | 8 | 1 | 2 | 3 | 2 |
| **Controlling & Unternehmensplanung** | 8 | 1 | 4 | 1 | 2 |
| **HR & KMU-Betrieb** | 8 | 2 | 3 | 2 | 1 |
| **GPAI, IT & Governance** | 8 | 2 | 2 | 2 | 2 |
| **Total** | **32** | **6** | **11** | **8** | **7** |

Five cases (`CASE-25`, `CASE-26`, `CASE-27`, `CASE-29`, `CASE-30`) explicitly test the **Article 6(3) derogation** boundary where an Annex III domain does *not* trigger full high-risk obligations due to narrow preparatory or procedural scope.

---

## 5. Deterministic Baseline Results

Executing `python -m aiact.cli --run-benchmark --output docs/results/baseline_eval_v1.json --markdown-out docs/results/BASELINE_EVAL_REPORT.md` (timestamp `2026-12-21T04:19:40Z`) yields:

| Metric | Deterministic Baseline (`deterministic-rule-engine-v1`) |
|---|---:|
| Total Cases | 32 |
| Correct Tier Predictions | 32 / 32 |
| Accuracy | **100.00 %** |
| Macro-F1 | **1.0000** |
| Article Containment Rate | **100.00 %** |
| Mean Article Jaccard Index | **0.8594** |

### 5.1 Confusion Matrix (Rows = Expected, Columns = Predicted)

| Expected \ Predicted | `prohibited` | `high_risk` | `limited_transparency` | `minimal` |
|---|---:|---:|---:|---:|
| `prohibited` | **6** | 0 | 0 | 0 |
| `high_risk` | 0 | **11** | 0 | 0 |
| `limited_transparency` | 0 | 0 | **8** | 0 |
| `minimal` | 0 | 0 | 0 | **7** |

### 5.2 Analytical Interpretation of the Jaccard Gap (0.8594 vs. 1.0000)

All **26 non-prohibited cases** — including the five Article 6(3) derogation edge cases — achieve exact article-set parity (Jaccard `1.00`). The **6 prohibited cases** (`CASE-06`, `CASE-12`, `CASE-16`, `CASE-17`, `CASE-22`, `CASE-31`) each score Jaccard `0.25` because the backwards-compatible `RiskClassifier` conservatively emits `["Article 5", "Article 9", "Article 10", "Article 14"]` whereas strict statutory ground truth requires `["Article 5"]` alone. This confirms that **recall-oriented containment metrics alone mask over-citation**, making Jaccard similarity essential for evaluating LLM compliance agents.

---

## 6. Planned Empirical LLM Evaluation (OpenAI for Science Agenda)

```bash
export OPENAI_API_KEY="sk-..."
python -m aiact.cli --run-benchmark \
  --adapter openai \
  --unstructured \
  --strategy rag_grounded \
  --model gpt-4o-mini \
  --output docs/results/openai_unstructured_rag.json \
  --markdown-out docs/results/OPENAI_UNSTRUCTURED_RAG_REPORT.md
```

**Primary Hypotheses**:
* **H1**: `rag_grounded` significantly reduces unsupported article citations compared to `zero_shot` and `few_shot`.
* **H2**: `agentic_verifier` lowers false-positive *high-risk* over-classification on `minimal` control cases and Article 6(3) derogation edge cases.
* **H3**: Running in `--unstructured` prose-only mode exposes statistically significant Macro-F1 gaps between compact and reasoning-class models on Annex III and FRIA boundary cases.

---

## 7. Limitations, Ethics & Reproducibility

* **Not Legal Advice**: AIActEU is an applied research prototype and educational governance framework. Neither automated risk tiers nor source-trust badges constitute formal legal advice or statutory conformity declarations.
* **Synthetic Cases**: All 32 benchmark records are synthetic abstractions; no personal, client, or confidential tax records are processed or stored.
* **Structured Profile Upper Bound**: The deterministic baseline evaluates structured `ModelProfile` fields (100 % upper bound). Genuine legal-text interpretation must be benchmarked with `--unstructured`.
* **Open Science & Archival**: Released under the **MIT License**, verified continuously on Python 3.11 & 3.12 via GitHub Actions (`.github/workflows/ci.yml`), archived on **Zenodo** with persistent DOI [10.5281/zenodo.25471316](https://doi.org/10.5281/zenodo.25471316) (Concept DOI: [10.5281/zenodo.25471315](https://doi.org/10.5281/zenodo.25471315)), and linked to ORCID [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562).

---

## 8. References

1. European Parliament & Council (2024). *Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act)*. Official Journal of the European Union. [EUR-Lex CELEX:32024R1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).
2. European Commission / EU AI Office (2025–2026). *General-Purpose AI Code of Practice & Transparency Labelling Guidelines*. [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/ai-office).
3. National Institute of Standards and Technology (NIST) (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. [NIST AI 100-1](https://doi.org/10.6028/NIST.AI.100-1).
4. ISO/IEC (2023). *ISO/IEC 42001:2023 — Information technology — Artificial intelligence — Management system*.
5. Kahraman, O. (2026). *AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance* (Version 1.0.1). Zenodo. [doi:10.5281/zenodo.25471316](https://doi.org/10.5281/zenodo.25471316). ORCID: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562). [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU).

```bibtex
@software{kahraman2026aiacteu,
  author    = {Kahraman, Orhan},
  title     = {{AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance}},
  year      = {2026},
  version   = {1.0.1},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25471316},
  url       = {https://doi.org/10.5281/zenodo.25471316},
  license   = {MIT}
}
```
