# AIActEU Benchmark Evaluation Report

- **Dataset**: AIActEU SME & Advisory Compliance Benchmark (v1.0.0)
- **Regulation**: Regulation (EU) 2024/1689 (EU AI Act)
- **Adapter / Model**: `baseline` / `deterministic-rule-engine-v1`
- **Strategy**: `schema_constrained`
- **Executed (UTC)**: `2026-12-21T06:22:31.056979+00:00`

## Summary Metrics

| Metric | Value |
|---|---:|
| Total Cases | 32 |
| Correct Tier Predictions | 32 / 32 |
| Accuracy | 100.00 % |
| Macro-F1 | 1.0000 |
| Mean Article Jaccard | 0.8594 |
| Article Containment Rate | 100.00 % |

## Per-Class Classification Metrics

| Risk Tier | Precision | Recall | F1 | Support |
|---|---:|---:|---:|---:|
| `prohibited` | 1.0000 | 1.0000 | 1.0000 | 6 |
| `high_risk` | 1.0000 | 1.0000 | 1.0000 | 11 |
| `limited_transparency` | 1.0000 | 1.0000 | 1.0000 | 8 |
| `minimal` | 1.0000 | 1.0000 | 1.0000 | 7 |

## Confusion Matrix (Rows = Expected, Columns = Predicted)

| Expected \ Predicted | `prohibited` | `high_risk` | `limited_transparency` | `minimal` |
|---|---: | ---: | ---: | ---:|
| `prohibited` | 6 | 0 | 0 | 0 |
| `high_risk` | 0 | 11 | 0 | 0 |
| `limited_transparency` | 0 | 0 | 8 | 0 |
| `minimal` | 0 | 0 | 0 | 7 |

## Case-Level Results

| Case | Sector | Expected | Predicted | Tier OK | Jaccard | Articles OK |
|---|---|---|---|---|---|---|
| `CASE-01` | Steuerberatung & Kanzlei | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-02` | Steuerberatung & Kanzlei | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-03` | Steuerberatung & Kanzlei | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-04` | Steuerberatung & Kanzlei | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-05` | Steuerberatung & Kanzlei | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-06` | Steuerberatung & Kanzlei | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-07` | Controlling & Unternehmensplanung | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-08` | Controlling & Unternehmensplanung | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-09` | Controlling & Unternehmensplanung | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-10` | Controlling & Unternehmensplanung | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-11` | Controlling & Unternehmensplanung | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-12` | Controlling & Unternehmensplanung | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-13` | HR & KMU-Betrieb | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-14` | HR & KMU-Betrieb | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-15` | HR & KMU-Betrieb | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-16` | HR & KMU-Betrieb | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-17` | HR & KMU-Betrieb | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-18` | HR & KMU-Betrieb | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-19` | GPAI, IT & Governance | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-20` | GPAI, IT & Governance | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-21` | GPAI, IT & Governance | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-22` | GPAI, IT & Governance | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-23` | GPAI, IT & Governance | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-24` | GPAI, IT & Governance | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-25` | Steuerberatung & Kanzlei | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-26` | Steuerberatung & Kanzlei | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-27` | Controlling & Unternehmensplanung | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-28` | Controlling & Unternehmensplanung | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
| `CASE-29` | HR & KMU-Betrieb | `minimal` | `minimal` | PASS | 1.00 | PASS |
| `CASE-30` | HR & KMU-Betrieb | `limited_transparency` | `limited_transparency` | PASS | 1.00 | PASS |
| `CASE-31` | GPAI, IT & Governance | `prohibited` | `prohibited` | PASS | 0.25 | PASS |
| `CASE-32` | GPAI, IT & Governance | `high_risk` | `high_risk` | PASS | 1.00 | PASS |
