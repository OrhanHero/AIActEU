# Research Methodology & Evaluation Framework

**Project**: AIActEU ([aiacteu.de](https://aiacteu.de) · [github.com/OrhanHero/AIActEU](https://github.com/OrhanHero/AIActEU))  
**Author**: Orhan Kahraman (B.A. Business Administration – Taxation / *Steuerberatung*, 5th Semester, IU International University of Applied Sciences)  
**ORCID**: [0009-0004-6323-3562](https://orcid.org/0009-0004-6323-3562)  
**DOI**: [10.5281/zenodo.25471316](https://doi.org/10.5281/zenodo.25471316) · **Bibliography**: [`docs/references.bib`](./references.bib)  
**Academic Contact**: [orhan.kahraman@iu-study.org](mailto:orhan.kahraman@iu-study.org)  
**Last Updated**: 2026-12-21  

---

## 1. Research Objective

Small and medium-sized enterprises (SMEs / *KMU*) as well as tax and management advisory practices (*Steuer- und Unternehmensberatungen*) increasingly adopt large language models (LLMs) and agentic workflows for knowledge-intensive planning, controlling, and compliance tasks. At the same time, **Regulation (EU) 2024/1689 (EU AI Act)** establishes binding risk classification, transparency (Art. 50), GPAI documentation (Art. 51–55), and human-oversight obligations (Art. 14).

This document defines the structured research questions, evaluation rubric, and reproducible reference scenarios used within **AIActEU** to benchmark prompting strategies, LLMs, and agentic workflows along legal and business-administration criteria.

---

## 2. Core Research Questions

* **RQ1 (Process & Controlling Integration)**: Which recurring analytical, planning, and compliance tasks in SMEs and tax/management advisory practices benefit measurably from agentic LLM workflows while maintaining verifiable human oversight (Art. 14 EU AI Act)?
* **RQ2 (Regulatory Operationalization for SMEs)**: How can statutory obligations under Regulation (EU) 2024/1689 (Annex III High-Risk classification, Art. 50 transparency labeling, Art. 53 training-data summaries, Art. 111 legacy-system transitions) be translated into lightweight, machine-readable technical artifacts (`aiact` CLI, JSON reports, AI-SBOMs) viable for SMEs without dedicated legal departments?
* **RQ3 (Methodical LLM & Prompting Evaluation)**: How do different prompting strategies (zero-shot, structured schema-constrained prompting, retrieval-grounded citation prompting, and multi-step agentic verification) compare across frontier and open-weight LLMs with respect to **traceability**, **factual precision**, **citation fidelity**, and **regulatory accuracy**?

---

## 3. Evaluation Rubric & Metrics

Every evaluated workflow or model run is scored across five operational dimensions:

| Dimension | Metric / Indicator | Operational Measurement | Target Threshold |
|---|---|---|---|
| **1. Traceability & Auditability** | Structured Output & Source Provenance | Machine-readable JSON schema compliance + explicit primary-source URL linkage | 100 % schema-valid; 0 unlinked factual claims |
| **2. Factual & Regulatory Precision** | Statutory Article Accuracy | Exact mapping to EU AI Act articles (e.g., Art. 5, 9–15, 26–27, 50, 51–55, 111) verified against EUR-Lex | >= 95 % precision on reference test suite |
| **3. Citation Fidelity** | Hallucination & Misattribution Rate | Share of generated summaries or legal citations unsupported by the referenced primary source | < 2 % unsupported claims |
| **4. Human Oversight Readiness** | Intervention & Labeling Clarity | Clear separation of *Primärquelle*, *Verifiziert*, and *KI-Analyse* (Art. 50); explicit disclaimer against automated legal advice | Mandatory on all outputs |
| **5. Economic Viability (SME)** | Cost per Task & Latency | Token cost per completed compliance/planning dossier and end-to-end latency | Transparent cost/quality trade-off |

---

## 4. Reference Evaluation Scenarios (SME & Advisory Practices)

To ensure practical relevance and reproducibility without exposing confidential client data, evaluations are structured around anonymized, synthetic SME and advisory scenarios:

### Scenario A — Tax Advisory Pre-Screening & Client Briefing (*Steuerkanzlei*)
* **Workflow**: Automated ingestion and summarization of regulatory updates (EU AI Act / digital tax compliance) into structured client briefings.
* **Regulatory Focus**: Art. 50 transparency labeling, source-trust classification, and prevention of fabricated statutory citations.
* **Evaluation Goal**: Compare unconstrained vs. citation-grounded prompting on factual precision and hallucination suppression.

### Scenario B — SME Corporate Planning & Controlling Agent (*Unternehmensplanung & Controlling*)
* **Workflow**: Multi-step agentic assistant analyzing synthetic budget variance and liquidity forecasts for an SME.
* **Regulatory Focus**: Art. 14 human-in-the-loop approval gates and Art. 12 logging/traceability of intermediate calculations.
* **Evaluation Goal**: Measure calculation consistency, audit-log completeness, and failure-detection rates across multi-step reasoning prompts.

### Scenario C — HR Screening & Annex III High-Risk Classification
* **Workflow**: Automated evaluation of an SME recruitment/CV-screening tool specification via `aiact.RiskClassifier` and LLM-assisted gap analysis.
* **Regulatory Focus**: Annex III High-Risk classification (Art. 9–15) vs. Limited Risk (Art. 50).
* **Evaluation Goal**: Verify deterministic alignment between rule-based classification (`tests/test_compliance.py`) and LLM-generated compliance checklists.

### Scenario D — GPAI Model Selection & AI-SBOM Documentation (Art. 53)
* **Workflow**: Comparing frontier proprietary models vs. locally hosted open-weight models for SME deployment using `aiact.SBOMGenerator` and Artificial Analysis v5.0 benchmarks.
* **Regulatory Focus**: Art. 53 training-data provenance, license compliance, and data-sovereignty trade-offs.
* **Evaluation Goal**: Quantify quality-to-cost ratios and documentation completeness for SME decision-makers.

---

## 5. Reproducibility & Open Science Principles

1. **Deterministic Baselines**: Core risk classification and AI-SBOM generation logic is implemented deterministically in `aiact/` and verified via automated unit tests (`pytest`).
2. **Versioned Data Registries**: All verified primary sources (`data/sources.json`), editorial dossiers (`data/featured.json`), and benchmark metadata (`data/benchmarks.json`) are version-controlled in Git.
3. **Strict Separation of Status**: Following [`COMPLIANCE.md`](../COMPLIANCE.md) and [`EDITORIAL_POLICY.md`](../EDITORIAL_POLICY.md), automated source status (*Primärquelle* / *KI-Analyse*) is strictly distinguished from human editorial verification (*Verifiziert*) and formal legal conformity assessments.
4. **Open License**: All code, schemas, and methodology artifacts are released under the **MIT License** ([`LICENSE`](../LICENSE)).
