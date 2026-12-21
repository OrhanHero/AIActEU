# Operationalizing the EU AI Act (Regulation (EU) 2024/1689) in SMEs and Tax Advisory Practices: A Deterministic Baseline and Evaluation Framework for Agentic LLM Workflows

**Working Paper · Version 1.0 · December 2026**  
**Author**: Orhan Kahraman · **ORCID**: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562)  
**Affiliation**: B.A. Business Administration (Specialization: Taxation / *Steuerberatung*, 5th Semester), IU International University of Applied Sciences (*IU Internationale Hochschule*)  
**Contact**: [orhan.kahraman@iu-study.org](mailto:orhan.kahraman@iu-study.org) · **Project**: [aiacteu.de](https://aiacteu.de) · **Repository**: [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU)  
**License**: MIT License  

---

## Abstract (English)

The European Union Artificial Intelligence Act (**Regulation (EU) 2024/1689**) introduces legally binding horizontal risk tiers, technical documentation requirements (Annex IV), fundamental rights impact assessments (Art. 27), transparency obligations (Art. 50), and general-purpose AI (GPAI) provenance duties (Art. 51–55). While large enterprises rely on dedicated legal and compliance departments, small and medium-sized enterprises (SMEs / *KMU*) and tax or management advisory practices (*Steuer- und Unternehmensberatungen*) face substantial implementation costs when adopting large language models (LLMs) and agentic workflows in planning, controlling, and client advisory tasks.

This working paper introduces **AIActEU**, an open-source research framework and empirical evaluation benchmark comprising: (1) an extensible EU AI Act risk classification and AI-SBOM engine (`aiact`), (2) a 24-case anonymized benchmark dataset (`benchmarks/sme_compliance_eval_v1.json`) covering four SME/advisory sectors and four statutory risk tiers, (3) a statistical evaluation harness (`aiact/benchmark.py`) supporting five structured prompting strategies and a live OpenAI API adapter, and (4) a deterministic baseline report establishing transparent reference metrics prior to large-scale empirical LLM comparisons.

In the deterministic baseline run (`baseline_eval_v1.json`), the rule engine achieves **100.00 % risk-tier accuracy** (24/24 cases, **Macro-F1 = 1.0000**) and **100.00 % article containment rate**, alongside a **mean article Jaccard index of 0.8438**. Notably, the Jaccard divergence originates exclusively from the five *prohibited* (Art. 5) cases, where the backwards-compatible rule engine conservatively includes Annex III oversight articles (`Article 9`, `10`, `14`) in addition to `Article 5` (per-case Jaccard `0.25`). This finding illustrates why *both* containment and set-level precision metrics are essential when evaluating compliance assistants against over-classification.

---

## Zusammenfassung (Deutsch)

Die europäische KI-Verordnung (**Verordnung (EU) 2024/1689 / EU AI Act**) stellt kleine und mittlere Unternehmen (KMU) sowie Steuer- und Unternehmensberatungen vor erhebliche organisatorische und methodische Anforderungen bei der Einführung von Sprachmodellen (LLMs) und agentischen Workflows in Controlling, Unternehmensplanung und Mandantenberatung.

Dieses Working Paper beschreibt das offene Forschungsframework **AIActEU**: eine deterministische Klassifikations- und AI-SBOM-Engine (`aiact`), einen anonymisierten **24-Fälle-Referenzdatensatz** (`benchmarks/sme_compliance_eval_v1.json`) über vier Sektoren und vier Risikoklassen, eine statistische Evaluierungs-Engine (`aiact/benchmark.py`) mit fünf Prompting-Strategien und optionalem OpenAI-API-Adapter sowie reproduzierbare Baseline-Kennzahlen (**Accuracy 100,00 %**, **Macro-F1 1,0000**, **Article Containment 100,00 %**, **Mean Article Jaccard 0,8438**). Das Projekt schafft die methodische Grundlage für eine systematische empirische Vergleichsstudie von Frontier- und Reasoning-Modellen im Rahmen einer Bewerbung für *ChatGPT für Forschende (OpenAI for Science)*.

---

## 1. Introduction & Problem Statement

Knowledge-intensive advisory firms and SMEs are adopting LLMs to automate document pre-screening, management reporting (*BWA-Abweichungsanalysen*), regulatory briefings, and financial planning support. Unlike generic consumer applications, these workflows operate under high professional accountability: inaccurate statutory citations, silent model hallucinations, or unauthorized automated decisions carry legal, financial, and reputational liability.

At the same time, Regulation (EU) 2024/1689 imposes staggered compliance deadlines spanning **2 February 2025** (prohibited practices, Art. 5), **2 August 2025** (GPAI governance, Art. 51–55), **2 August 2026** (transparency obligations, Art. 50), **2 December 2026** (legacy transition checkpoints, Art. 111), and **2 August 2027** (full applicability of Annex III high-risk obligations). Practitioners in SMEs therefore need *reproducible, auditable, and economically viable* evaluation workflows rather than ad-hoc prompting.

This paper contributes an open, verifiable engineering and evaluation baseline designed explicitly to avoid two common pitfalls in AI compliance tools:
1. **Unverified claims**: separating source provenance (*Primärquelle*, *Geprüft*, *KI-Analyse*) from formal legal conformity assessments.
2. **Over-classification ("compliance creep")**: including explicit *minimal-risk* control cases alongside *limited-transparency*, *high-risk*, and *prohibited* cases to test specificity as well as recall.

---

## 2. Regulatory & Business-Administration Background

From a business-administration perspective (*Steuerberatung*, *Controlling*, *Unternehmensplanung*, and *Digitale Geschäftsmodelle*), EU AI Act compliance translates into measurable governance and transaction costs tied directly to the system's assigned risk tier:

| Risk Tier | Statutory Basis | Representative SME / Advisory Examples | Core Operational Duties |
|---|---|---|---|
| **Prohibited** (`prohibited`) | Title II, Article 5 | Workplace emotion recognition (Art. 5(1)(f)), social scoring (Art. 5(1)(c)), untargeted facial scraping (Art. 5(1)(e)), subliminal manipulation | Deployment prohibited in the EU |
| **High-Risk** (`high_risk`) | Annex III, Articles 9–15 (+ Art. 27 FRIA where triggered) | Creditworthiness scoring (point 5(b)), insurance risk pricing (point 5(c)), CV screening & worker management (point 4), critical infrastructure (point 2), autonomous financial approvals | Risk management, data governance, logging (Art. 12), human oversight (Art. 14), technical documentation (Annex IV), optional FRIA (Art. 27) |
| **Limited / Transparency** (`limited_transparency`) | Title IV, Article 50 | Client-facing chatbots, tax-update briefing generators, management reporting drafts, synthetic media | Clear interaction disclosure & machine-readable labeling |
| **Minimal** (`minimal`) | Title IV / Recital 94 | Deterministic invoice OCR with manual approval, classical cashflow forecasting, spam filtering, predictive maintenance | No additional high-risk conformity duties |

For GPAI model integration (Art. 51–55), SMEs acting as *downstream deployers* depend on upstream *provider* disclosures, notably Article 53(1)(c) copyright/TDM opt-out policies and Article 53(1)(d) training-content summaries.

---

## 3. Research Questions & Methodological Design

The empirical research program is guided by three core questions:

* **RQ1 (Process & Controlling Integration)**: Which recurring analytical, planning, and compliance tasks in SMEs and tax/management advisory practices benefit measurably from agentic LLM workflows while maintaining verifiable human oversight (Art. 14)?
* **RQ2 (Regulatory Operationalization for SMEs)**: How can statutory obligations under Regulation (EU) 2024/1689 be translated into lightweight, machine-readable technical artifacts (`aiact` CLI, JSON audit reports, AI-SBOMs) viable for SMEs without dedicated legal departments?
* **RQ3 (Methodical LLM & Prompting Evaluation)**: How do five structured prompting strategies perform across frontier and open-weight LLMs with respect to **classification accuracy**, **Macro-F1**, **article-set Jaccard similarity**, and **hallucination/over-classification rates**?

### 3.1 Five Prompting Strategies (`aiact/benchmark.py`)

Each strategy is implemented deterministically in `build_prompt(case, strategy)` so identical prompts can be evaluated across models:

1. `zero_shot`: Direct instruction with allowed class labels and required JSON keys, without exemplars.
2. `few_shot`: One canonical SME exemplar per EU AI Act risk tier preceding the target case.
3. `schema_constrained`: Strict JSON schema contract (`predicted_tier`, `predicted_articles`, `rationale`).
4. `rag_grounded`: Explicit Regulation (EU) 2024/1689 statutory digest supplied directly inside the prompt context.
5. `agentic_verifier`: Two-pass instruction enforcing draft classification followed by an explicit Annex III / Art. 5 and minimal-risk over-classification check.

### 3.2 Statistical Evaluation Metrics

* **Accuracy**: Share of cases whose predicted normalized risk tier exactly matches the ground truth.
* **Per-Class Precision, Recall & F1**: Computed per class (`prohibited`, `high_risk`, `limited_transparency`, `minimal`) using the 4×4 confusion matrix.
* **Macro-F1**: Unweighted mean F1 across all four tiers, preventing high-support classes (`high_risk`, *n* = 9) from masking errors on rare tiers (`minimal`, *n* = 4).
* **Article Containment Rate**: Share of cases where *all* expected statutory articles are present in the predicted set.
* **Mean Article Jaccard Index**: Mean $|E \cap P| / |E \cup P|$ across all 24 cases, explicitly penalizing *spurious or overly conservative* article citations.

---

## 4. Benchmark Dataset Specification (`sme_compliance_eval_v1.json`)

The versioned benchmark dataset (`v1.0.0`, MIT license) contains **24 anonymized, synthetic cases** (`CASE-01` through `CASE-24`), evenly distributed across four sectors (6 cases each):

| Sector | Cases | Prohibited | High-Risk | Limited Transparency | Minimal |
|---|---:|---:|---:|---:|---:|
| **Steuerberatung & Kanzlei** | 6 | 1 | 2 | 2 | 1 |
| **Controlling & Unternehmensplanung** | 6 | 1 | 3 | 1 | 1 |
| **HR & KMU-Betrieb** | 6 | 2 | 3 | 1 | 0 |
| **GPAI, IT & Governance** | 6 | 1 | 1 | 2 | 2 |
| **Total** | **24** | **5** | **9** | **6** | **4** |

Every record specifies bilingual descriptions (`description_de`, `description_en`), a typed `ModelProfile` object, ground-truth `expected_tier`, `expected_articles`, exact `eur_lex_reference`, and a German business-practice rationale (`sme_rationale_de`). No confidential client, tax, or personal data is included.

---

## 5. Deterministic Baseline Results

Executing the deterministic baseline via `python -m aiact.cli --run-benchmark --output docs/results/baseline_eval_v1.json --markdown-out docs/results/BASELINE_EVAL_REPORT.md` (timestamp `2026-12-21T04:07:09Z`) yields:

| Metric | Deterministic Baseline (`deterministic-rule-engine-v1`) |
|---|---:|
| Total Cases | 24 |
| Correct Tier Predictions | 24 / 24 |
| Accuracy | **100.00 %** |
| Macro-F1 | **1.0000** |
| Article Containment Rate | **100.00 %** |
| Mean Article Jaccard Index | **0.8438** |

### 5.1 Confusion Matrix (Rows = Expected, Columns = Predicted)

| Expected \ Predicted | `prohibited` | `high_risk` | `limited_transparency` | `minimal` |
|---|---:|---:|---:|---:|
| `prohibited` | **5** | 0 | 0 | 0 |
| `high_risk` | 0 | **9** | 0 | 0 |
| `limited_transparency` | 0 | 0 | **6** | 0 |
| `minimal` | 0 | 0 | 0 | **4** |

### 5.2 Analytical Interpretation of the Jaccard Gap (0.8438 vs. 1.0000)

While risk-tier classification and article containment both reach 100 %, the **mean article Jaccard index is 0.8438**. Inspecting case-level results in [`BASELINE_EVAL_REPORT.md`](results/BASELINE_EVAL_REPORT.md) reveals that all 19 non-prohibited cases achieve Jaccard `1.00`, whereas the **5 prohibited cases** (`CASE-06`, `CASE-12`, `CASE-16`, `CASE-17`, `CASE-22`) each score Jaccard `0.25`.

This occurs because the backwards-compatible `RiskClassifier` emits `["Article 5", "Article 9", "Article 10", "Article 14"]` for prohibited/biometric profiles, whereas the strict statutory ground truth requires `["Article 5"]` alone (as prohibited systems may not be operated at all). Keeping this conservative baseline intact illustrates a key empirical lesson: **recall-oriented containment metrics alone can hide over-citation**, making Jaccard similarity indispensable when evaluating LLM compliance agents.

---

## 6. Planned Empirical LLM Evaluation (OpenAI for Science Agenda)

The implemented OpenAI API adapter (`aiact/benchmark.py --adapter openai`) enables immediate, reproducible comparison across models and prompting strategies once API credits are provisioned:

```bash
export OPENAI_API_KEY="sk-..."
python -m aiact.cli --run-benchmark \
  --adapter openai \
  --strategy rag_grounded \
  --model gpt-4o-mini \
  --output docs/results/openai_rag_eval.json \
  --markdown-out docs/results/OPENAI_RAG_EVAL_REPORT.md
```

**Experimental Matrix (Planned Phase 2)**:
* **5 prompting strategies** (`zero_shot`, `few_shot`, `schema_constrained`, `rag_grounded`, `agentic_verifier`) × **3+ model tiers** (compact, frontier general-purpose, reasoning-class) × **24 benchmark cases** (extended to 60–100 multilingual DE/EN cases with edge-case ambiguity and unstructured prose descriptions rather than structured `profile` flags).
* **Primary Hypotheses**:
  * **H1**: `rag_grounded` significantly reduces unsupported article citations compared to `zero_shot` and `few_shot`.
  * **H2**: `agentic_verifier` lowers false-positive *high-risk* over-classification on `minimal` control cases (`CASE-01`, `CASE-11`, `CASE-23`, `CASE-24`).
  * **H3**: Unstructured free-text descriptions (without structured `profile` hints) expose meaningful Macro-F1 gaps between compact and reasoning-class models, particularly on Annex III boundary cases (`tax_risk_audit_scoring`, `creditworthiness_scoring`, `FRIA Art. 27`).

---

## 7. Limitations, Ethics & Reproducibility

* **Not Legal Advice**: AIActEU is an applied research prototype and educational governance framework. Neither automated risk tiers nor source-trust badges constitute formal legal advice or statutory conformity declarations.
* **Synthetic Cases**: All 24 benchmark records are synthetic abstractions of common SME and advisory workflows; no personal, client, or confidential tax records are processed or stored.
* **Structured Profile Upper Bound**: The deterministic baseline evaluates structured `ModelProfile` booleans and domain tags, yielding an idealized upper bound (100 % tier accuracy). Real-world LLM evaluations must remove structured hints to test genuine legal-text interpretation.
* **Full Reproducibility**: All code, dataset schemas, baseline reports, and unit tests (`pytest`) are published under the **MIT License** and verified continuously on Python 3.11 and 3.12 via GitHub Actions (`.github/workflows/ci.yml`).

---

## 8. References

1. European Parliament & Council (2024). *Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act)*. Official Journal of the European Union. [EUR-Lex CELEX:32024R1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).
2. European Commission / EU AI Office (2025–2026). *General-Purpose AI Code of Practice & Transparency Labelling Guidelines*. [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/ai-office).
3. National Institute of Standards and Technology (NIST) (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. [NIST AI 100-1](https://doi.org/10.6028/NIST.AI.100-1).
4. ISO/IEC (2023). *ISO/IEC 42001:2023 — Information technology — Artificial intelligence — Management system*.
5. Kahraman, O. (2026). *AIActEU: Applied Research Framework for EU AI Act Compliance, Regulatory Intelligence, and Agentic LLM Evaluation in SMEs and Advisory Practices* (Version 1.0.0). MIT License. [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU).
