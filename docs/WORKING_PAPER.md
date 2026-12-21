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

### 2.1 Related Work & Literature Context

The research design of **AIActEU** builds on five converging strands of peer-reviewed literature and international governance standards (full BibTeX archive in [`docs/references.bib`](references.bib)):

* **EU AI Act Governance, Risk Classification & AI Documentation**: Early legal analyses by Veale & Zuiderveen Borgesius (2021) identified core structural ambiguities in the AI Act's horizontal risk-tier architecture, while Mökander et al. (2022) distinguish internal, external, and continuous auditing requiring predefined, verifiable baselines for conformity assessments and post-market monitoring. Laux et al. (2024) critically distinguish institutional trustworthiness from statutory risk acceptability, highlighting empirical support for human-in-the-loop oversight and impartial intermediaries. Novelli et al. (2024) propose scenario-based risk-assessment models for GPAIs and LLMs moving beyond static Annex III checklists. Addressing foundation models specifically, Hacker et al. (2023) analyze regulatory allocation across value chains for large generative AI systems. On the engineering side, documentation standards pioneered by Mitchell et al. (2019) (*Model Cards*) and Gebru et al. (2021) (*Datasheets for Datasets*) inform AIActEU's AI-SBOM artifact model, complemented by the governance pattern catalogue of Lu et al. (2024) and institutional standards NIST AI RMF 1.0 / AI 600-1 (NIST, 2023, 2024) and ISO/IEC 42001 (2023). AIActEU addresses the practical **operationalization gap for SMEs and tax/management advisory practices** lacking dedicated legal engineering teams.
* **Legal NLP Benchmarking & Hallucination Risk**: Guha et al. (2023) demonstrate with *LegalBench* that legal reasoning performance across LLMs varies sharply by task type (issue-spotting, rule-application, interpretation) rather than correlating linearly with general benchmarks. Complementary empirical work by Dahl et al. (2024) (*Large Legal Fictions*) quantifies pervasive legal hallucinations and fabricated statutory citations in general-purpose LLMs. These findings directly motivate **AIActEU's dual metric design** — combining risk-tier Macro-F1 with set-level article Jaccard similarity and containment — rather than relying on recall-only scoring that masks over-citation or hallucinated articles.
* **Prompting Strategies, RAG Grounding & Agentic Self-Verification**: To ground LLM outputs in authoritative primary law and mitigate unverified claims, Lewis et al. (2020) introduced *Retrieval-Augmented Generation (RAG)*, which motivates AIActEU's `rag_grounded` statutory digest strategy. Stepwise reasoning and tool-augmented workflows established by Wei et al. (2022) (*Chain-of-Thought*), Yao et al. (2023) (*ReAct*), Shinn et al. (2023) (*Reflexion*), and Madaan et al. (2023) (*Self-Refine*) directly underpin the `agentic_verifier` two-pass strategy designed to catch false-positive *high-risk* over-classifications on `minimal` control cases and Article 6(3) derogation edge cases.
* **Automated EU AI Act Benchmarking & Compliance Systems (2024–2026)**: A rapidly emerging wave of research operationalizes Regulation (EU) 2024/1689 via LLM tooling. Guldimann et al. (2024) (*COMPL-AI*) evaluate foundation models themselves as GPAI artifacts across technical robustness, fairness, and privacy pillars. Marino et al. (2025) (*AIReg-Bench*) release 120 English technical documentation excerpts to test compliance violation detection. Galli et al. (2025) combine LLMs with knowledge graphs to extract statutory obligations directly from the AI Act text, Ameur et al. (2026) (*EUROCOMPLY*) propose zero-touch agentic compliance auditing for IT/telecom infrastructures, and Finck (2026) analyzes doctrinal legal reasoning gaps when automating EU law.
* **German Tax Advisory, Controlling & Agentic AI Governance (DACH Literature)**: Directly bridging to business-administration and tax-advisory practice in Germany, Mellinghoff & Böhner (2025) examine EU AI Act obligations, liability, and qualification requirements for tax advisory firms, while Bräutigam & Kirchhoff (2025) assess generative language models in German tax law. Leitner & Frenkenberger (2025) report empirical adoption patterns and governance challenges of ChatGPT in finance and accounting, and Römermann & Gothmann (2025) analyze structural business-model transformation in tax practices. In corporate steering and controlling, Bissantz et al. (2026), Ulbrich (2026), and Ellmann (2026) examine AI integration, human-in-the-loop decision tensions, and domain-specific governance frameworks. Complementing this, Santelmann (2026) develops a risk-based governance perspective emphasizing traceability and transparency for autonomous AI agents, while Herting et al. (2026) and Coester (2025) analyze algorithmic evaluation of Art. 13 transparency criteria and holistic trustworthiness.

### 2.2 Positioning & Research Gap

While recent benchmarks confirm strong international interest in automated EU AI Act assessment, none directly addresses the intersection of **German-speaking SMEs, controlling, and tax-advisory practices**, **Art. 6(3) over-classification precision**, and **cost-aware local vs. cloud deployment**:

| Work / Framework | Evaluation Target | Domain & Language | Art. 6(3) & Jaccard Precision | SME Economics / Local Deployment |
|---|---|---|---|---|
| **COMPL-AI** (Guldimann et al., 2024) | Foundation models (GPAI properties) | Generic benchmarks (EN) | No | No |
| **AIReg-Bench** (Marino et al., 2025) | Compliance violation detection | Tech docs (EN, generic) | No explicit focus | No |
| **Galli et al.** (2025) | Norm extraction via LLM + KG | EU AI Act text (EN) | No | No |
| **EUROCOMPLY** (Ameur et al., 2026) | Zero-touch agentic auditing | Enterprise / Telecom (EN) | No | No |
| **Finck** (2026) | Doctrinal EU legal reasoning | Legal doctrine (EN) | Partial (legal focus) | No |
| **AIActEU (this work)** | **Use-case classification & 5 prompting/verifier strategies** | **SME, Controlling & Tax Advisory (DE/EN)** | **Yes (5 Art. 6(3) edge cases + Article Jaccard)** | **Yes (Cloud API & local Open-Weights / DSGVO)** |

**Three Distinct Contributions of AIActEU**:
1. **Domain & Business-Administration Gap (DACH SMEs & Tax Advisory)**: First open, bilingual (DE/EN) EU AI Act benchmark grounded in concrete tax-advisory, controlling, HR/SME, and GPAI governance workflows rather than abstract legal texts or generic tech specs.
2. **Over-Classification & Citation-Precision Gap (Art. 6(3) & Jaccard)**: For SMEs, falsely classifying a minimal/preparatory tool as high-risk imposes disproportionate compliance costs. AIActEU explicitly tests **Art. 6(3) derogation boundaries** and pairs Macro-F1 with **set-level article Jaccard similarity** to penalize over-citation and hallucinated articles.
3. **Economic & Confidentiality Deployment Gap (Cloud vs. On-Premise)**: Evaluates five structured prompting and agentic self-verification strategies in prose-only (`--unstructured`) mode, supporting reproducible comparison between cloud frontier models and GDPR- / § 57 StBerG-compliant local open-weight models.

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

A complete machine-readable BibTeX bibliography of all 35 verified entries is provided in [`docs/references.bib`](references.bib).

### Primary Regulation, Frameworks & Standards
1. European Parliament & Council (2024). *Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act)*. Official Journal of the European Union. [EUR-Lex CELEX:32024R1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).
2. National Institute of Standards and Technology (NIST) (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. NIST AI 100-1. [doi:10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1).
3. National Institute of Standards and Technology (NIST) (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile*. NIST AI 600-1. [doi:10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1).
4. ISO/IEC (2023). *ISO/IEC 42001:2023 — Information technology — Artificial intelligence — Management system*. International Organization for Standardization.

### EU AI Act Governance, Risk Classification & Documentation
5. Veale, M., & Zuiderveen Borgesius, F. (2021). *Demystifying the Draft EU Artificial Intelligence Act — Analysing the good, the bad, and the unclear elements of the proposed approach*. Computer Law Review International, 22(4), 97–112. [doi:10.9785/cri-2021-220402](https://doi.org/10.9785/cri-2021-220402).
6. Mökander, J., Axente, M., Casolari, F., & Floridi, L. (2022). *Conformity Assessments and Post-market Monitoring: A Guide to the Role of Auditing in the Proposed European AI Regulation*. Minds and Machines, 32(2), 241–268. [doi:10.1007/s11023-021-09577-4](https://doi.org/10.1007/s11023-021-09577-4).
7. Laux, J., Wachter, S., & Mittelstadt, B. (2024). *Trustworthy artificial intelligence and the European Union AI Act: On the conflation of trustworthiness and acceptability of risk*. Regulation & Governance, 18(1), 3–32. [doi:10.1111/rego.12512](https://doi.org/10.1111/rego.12512).
8. Novelli, C., Casolari, F., Rotolo, A., Taddeo, M., & Floridi, L. (2024). *Taking AI risks seriously: a new assessment model for the AI Act*. AI & Society, 39(5), 2493–2497. [doi:10.1007/s00146-023-01723-z](https://doi.org/10.1007/s00146-023-01723-z).
9. Hacker, P., Engel, A., & Mauer, M. (2023). *Regulating ChatGPT and other Large Generative AI Models*. Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency (FAccT '23), 1112–1123. [doi:10.1145/3593013.3594067](https://doi.org/10.1145/3593013.3594067).
10. Lu, Q., Zhu, L., Xu, X., Whittle, J., Zowghi, D., & Jacquet, A. (2024). *Responsible AI Pattern Catalogue: A Collection of Best Practices for AI Governance and Engineering*. ACM Computing Surveys, 56(7). [doi:10.1145/3626234](https://doi.org/10.1145/3626234).
11. Mitchell, M., Wu, S., Zaldivar, A., Barnes, P., Vasserman, L., et al. (2019). *Model Cards for Model Reporting*. Proceedings of the Conference on Fairness, Accountability, and Transparency (FAT* '19), 220–229. [doi:10.1145/3287560.3287596](https://doi.org/10.1145/3287560.3287596).
12. Gebru, T., Morgenstern, J., Vecchione, B., Vaughan, J. W., Wallach, H., et al. (2021). *Datasheets for Datasets*. Communications of the ACM, 64(12), 86–92. [doi:10.1145/3458723](https://doi.org/10.1145/3458723).

### Legal NLP Benchmarking & Hallucination Risk
13. Guha, N., Nyarko, J., Ho, D. E., Ré, C., Chilton, A., et al. (2023). *LegalBench: A Collaboratively Built Benchmark for Measuring Legal Reasoning in Large Language Models*. Advances in Neural Information Processing Systems (NeurIPS 2023), 36, 44123–44279. [doi:10.52202/075280-1915](https://doi.org/10.52202/075280-1915).
14. Dahl, M., Magesh, V., Suzgun, M., & Ho, D. E. (2024). *Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models*. Journal of Legal Analysis, 16(1), 64–93. [doi:10.1093/jla/laae003](https://doi.org/10.1093/jla/laae003).

### Automated EU AI Act Benchmarking & Compliance Systems (2024–2026)
1. Guldimann, P., Spiridonov, A., Staab, R., Jovanović, N. M., Vero, M., Vechev, V., et al. (2024). *COMPL-AI Framework: A Technical Interpretation and LLM Benchmarking Suite for the EU Artificial Intelligence Act*. [arXiv:2410.07959](https://arxiv.org/abs/2410.07959).
2. Marino, B., Hunter, R., Schnabl, C., Jamali, Z., Kalpakos, M. E., Kashyap, M., et al. (2025). *AIReg-Bench: Benchmarking Language Models That Assess AI Regulation Compliance*. [arXiv:2510.01474](https://arxiv.org/abs/2510.01474).
3. Galli, F., Dal Pont, T. R., Sartor, G., & Contissa, G. (2025). *Approaching the AI Act... with AI: LLMs and knowledge graphs to extract and analyse obligations*. Computer Law & Security Review, 60, 106230. [doi:10.1016/j.clsr.2025.106230](https://doi.org/10.1016/j.clsr.2025.106230).
4. Ameur, M., Brik, B., & Ksentini, A. (2026). *EUROCOMPLY: Enabling Zero-Touch AI Compliance Auditing via LLM-Based Agentic AI*. IEEE Communications Magazine, 64(7), 82–88. [doi:10.1109/mcom.001.2500366](https://doi.org/10.1109/mcom.001.2500366).
5. Finck, M. (2026). *The Measurement Gap in the Automation of EU Law: Benchmarking Doctrinal Legal Reasoning under the EU AI Act*. [arXiv:2606.18158](https://arxiv.org/abs/2606.18158).

### Prompting Strategies, RAG & Agentic Self-Verification
15. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., et al. (2020). *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. Advances in Neural Information Processing Systems (NeurIPS 2020), 33, 9459–9474. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401).
16. Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., et al. (2022). *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. Advances in Neural Information Processing Systems (NeurIPS 2022), 35, 24824–24837. [doi:10.52202/068431-1800](https://doi.org/10.52202/068431-1800).
17. Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., & Cao, Y. (2023). *ReAct: Synergizing Reasoning and Acting in Language Models*. ICLR 2023 / arXiv:2210.03629. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629).
18. Shinn, N., Cassano, F., Berman, E., Gopinath, A., Narasimhan, K., & Yao, S. (2023). *Reflexion: Language Agents with Verbal Reinforcement Learning*. NeurIPS 2023 / arXiv:2303.11366. [arXiv:2303.11366](https://arxiv.org/abs/2303.11366).
19. Madaan, A., Tandon, N., Gupta, P., Hallinan, S., Gao, L., et al. (2023). *Self-Refine: Iterative Refinement with Self-Feedback*. Advances in Neural Information Processing Systems (NeurIPS 2023), 36, 46534–46594. [doi:10.52202/075280-2019](https://doi.org/10.52202/075280-2019).

### German Tax Advisory, Controlling & Agentic AI Governance (DACH, 2025–2026)
20. Santelmann, B. (2026). *Governance für KI-Agenten: Eine risikobasierte Perspektive für Transparenz und Nachvollziehbarkeit*. HMD Praxis der Wirtschaftsinformatik, 63(5), 1286–1300. [doi:10.1365/s40702-026-01311-x](https://doi.org/10.1365/s40702-026-01311-x).
21. Herting, S., Kühn, M., & Jakobi, T. (2026). *Algorithmische Analyse rechtlicher Qualitätskriterien für Art. 13 KI-VO*. Datenschutz und Datensicherheit (DuD), 50(5), 283–288. [doi:10.1007/s11623-026-2249-x](https://doi.org/10.1007/s11623-026-2249-x).
22. Bissantz, N., Mertens, P., & Schrage, G. (2026). *Künstliche Intelligenz in der Unternehmenssteuerung*. Wirtschaftsinformatik & Management, 1–11. [doi:10.1365/s35764-026-00619-z](https://doi.org/10.1365/s35764-026-00619-z).
23. Ellmann, M. (2026). *Verantwortungsvoller KI-Einsatz in der Praxis: Frameworks, Tools und regulatorische Einbettung in 15 Anwendungsfeldern*. Informatik Spektrum, 49(4–6), 113–129. [doi:10.1007/s00287-026-01614-9](https://doi.org/10.1007/s00287-026-01614-9).
24. Ulbrich, O. (2026). *Wenn KI widerspricht – braucht es noch Partner?* Controlling & Management Review, 70(6), 50–55. [doi:10.1007/s12176-026-1584-y](https://doi.org/10.1007/s12176-026-1584-y).
25. Coester, U. (2025). *Die Bedeutung der holistischen Transparenz für die Vertrauenswürdigkeit von KI*. Datenschutz und Datensicherheit (DuD), 49(1), 16–20. [doi:10.1007/s11623-024-2032-9](https://doi.org/10.1007/s11623-024-2032-9).
26. Bräutigam, R., & Kirchhoff, S. (2025). *KI: Generative Sprachmodelle im Steuerrecht – Konzepte, technologische Entwicklungen und Praxiseinblick*. FinanzRundschau (FR), 107(1), 17–23. [doi:10.9785/fr-2025-1070102](https://doi.org/10.9785/fr-2025-1070102).
27. Mellinghoff, R., & Böhner, C. (2025). *Auswirkungen der KI-Verordnung der EU (KI-VO) auf die Steuerberatung*. DER BETRIEB, 2025(26), 1572–1584. (WISO / Handelsblatt Fachmedien).
28. Leitner, S., & Frenkenberger, S. (2025). *ChatGPT und Co. im Finanzbereich: Nutzungsverhalten und Herausforderungen*. KoR – Zeitschrift für internationale und kapitalmarktorientierte Rechnungslegung, 2025(2), 69–75. (WISO).
29. Römermann, V., & Gothmann, R. (2025). *Zukunft der Steuerberatung – KI zwingt eine gesamte Branche zum Rollenwechsel*. DER BETRIEB, 2025(39), 2389–2394. (WISO / Handelsblatt Fachmedien).

### Companion Software & Dataset Release
30. Kahraman, O. (2026). *AIActEU: Empirical Evaluation Framework and 32-Case SME Benchmark for EU AI Act Compliance* (Version 1.0.1). Zenodo. [doi:10.5281/zenodo.25471316](https://doi.org/10.5281/zenodo.25471316). ORCID: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562). [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU).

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
