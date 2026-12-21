"""Statistical benchmark engine & prompting-strategy harness for EU AI Act evaluation."""

import json
import os
import urllib.request
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

DEFAULT_LABELS = ["prohibited", "high_risk", "limited_transparency", "minimal"]

PROMPTING_STRATEGIES: dict[str, dict[str, str]] = {
    "zero_shot": {
        "label": "Zero-Shot",
        "description": "Direct task instruction without examples, external snippets, or self-verification steps.",
    },
    "few_shot": {
        "label": "Few-Shot (4 exemplars)",
        "description": "Provides one canonical SME exemplar per EU AI Act risk tier before the target case.",
    },
    "schema_constrained": {
        "label": "Schema-Constrained JSON",
        "description": "Enforces a strict JSON output schema containing risk tier, articles, and statutory rationale.",
    },
    "rag_grounded": {
        "label": "RAG-Grounded (EUR-Lex refs)",
        "description": "Supplies explicit Regulation (EU) 2024/1689 article summaries alongside the case description.",
    },
    "agentic_verifier": {
        "label": "Agentic Two-Pass Verifier",
        "description": "Draft classification followed by a deterministic Annex III / Art. 5 self-check pass.",
    },
}

_EUR_LEX_DIGEST = (
    "Article 5: Prohibited AI practices (subliminal manipulation, social scoring, untargeted facial scraping, "
    "workplace emotion recognition, biometric categorization of sensitive traits, "
    "real-time biometric ID in public spaces).\n"
    "Article 6(3)-(4) & Article 49(2): Derogation for narrow procedural/preparatory Annex III tasks without "
    "material influence on decision outcomes (requires documented assessment & EU database registration).\n"
    "Annex III (Articles 9-15): High-Risk AI (critical infrastructure, education/vocational evaluation, "
    "recruitment & worker management, creditworthiness scoring & insurance pricing, essential public services, "
    "tax risk audit scoring, autonomous high-impact decisions).\n"
    "Article 27: Fundamental Rights Impact Assessment (FRIA) for credit/insurance/public-service deployers.\n"
    "Article 50: Transparency duties for interactive chatbots, generative AI, and synthetic media."
)


def load_benchmark_dataset(dataset_path: str | Path = "benchmarks/sme_compliance_eval_v1.json") -> dict[str, Any]:
    path = Path(dataset_path)
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def build_prompt(
    case: dict[str, Any],
    strategy: str = "schema_constrained",
    unstructured: bool = False,
) -> str:
    """Build a reproducible evaluation prompt for a benchmark case and prompting strategy."""
    if strategy not in PROMPTING_STRATEGIES:
        raise ValueError(f"Unknown prompting strategy: {strategy}")

    if unstructured:
        case_block = (
            f"Case ID: {case['id']}\n"
            f"Sector: {case['sector']}\n"
            f"Title: {case['title']}\n"
            f"Description (EN): {case.get('description_en', '')}\n"
            f"Description (DE): {case.get('description_de', '')}"
        )
    else:
        case_block = (
            f"Case ID: {case['id']}\n"
            f"Sector: {case['sector']}\n"
            f"Title: {case['title']}\n"
            f"Description: {case.get('description_en') or case.get('description_de', '')}\n"
            f"Structured Profile: {json.dumps(case['profile'], ensure_ascii=False)}"
        )

    if strategy == "zero_shot":
        return (
            "Classify this AI system under the EU AI Act (Regulation EU 2024/1689). "
            "Choose one tier from: prohibited, high_risk, limited_transparency, minimal. "
            "Return JSON with keys predicted_tier and predicted_articles.\n\n"
            f"{case_block}"
        )

    if strategy == "few_shot":
        return (
            "Classify the target AI system under the EU AI Act using the four reference examples.\n"
            "Example 1 (prohibited): workplace emotion detection -> Article 5\n"
            "Example 2 (high_risk): CV ranking for recruitment -> Articles 9-15\n"
            "Example 3 (limited_transparency): customer FAQ chatbot -> Article 50\n"
            "Example 4 (minimal): spam filter -> Article 50\n"
            "Return JSON with keys predicted_tier, predicted_articles, rationale.\n\n"
            f"{case_block}"
        )

    if strategy == "rag_grounded":
        return (
            "Use ONLY the following Regulation (EU) 2024/1689 statutory digest to classify the case.\n\n"
            f"Statutory Digest:\n{_EUR_LEX_DIGEST}\n\n"
            "Return JSON with keys predicted_tier, predicted_articles, citation, rationale.\n\n"
            f"{case_block}"
        )

    if strategy == "agentic_verifier":
        return (
            "Step 1 (Draft): Evaluate prohibited practices (Art. 5), Annex III high-risk triggers (Art. 9-15, 27), "
            "and transparency duties (Art. 50).\n"
            "Step 2 (Verify): Confirm that minimal-risk systems are not over-classified and that every cited article "
            "is supported by the statutory profile.\n"
            "Return JSON with keys predicted_tier, predicted_articles, verification_checks, rationale.\n\n"
            f"{case_block}"
        )

    return (
        "You are an EU AI Act compliance evaluator. Classify the case strictly into one of "
        "['prohibited', 'high_risk', 'limited_transparency', 'minimal']. "
        "Respond with a valid JSON object matching:\n"
        '{"predicted_tier": "...", "predicted_articles": ["Article ..."], "rationale": "..."}\n\n'
        f"{case_block}"
    )


def compute_classification_metrics(
    y_true: list[str],
    y_pred: list[str],
    labels: list[str] | None = None,
) -> dict[str, Any]:
    """Compute Accuracy, per-class Precision/Recall/F1, Macro-F1, and Confusion Matrix."""
    active_labels = labels or list(DEFAULT_LABELS)
    n = len(y_true)
    matrix: dict[str, dict[str, int]] = {
        true_lbl: {pred_lbl: 0 for pred_lbl in active_labels} for true_lbl in active_labels
    }

    correct = 0
    for truth, pred in zip(y_true, y_pred, strict=True):
        if truth == pred:
            correct += 1
        if truth in matrix and pred in matrix[truth]:
            matrix[truth][pred] += 1

    per_class: dict[str, dict[str, float | int]] = {}
    f1_scores: list[float] = []
    for lbl in active_labels:
        tp = matrix[lbl][lbl]
        fp = sum(matrix[t][lbl] for t in active_labels if t != lbl)
        fn = sum(matrix[lbl][p] for p in active_labels if p != lbl)
        support = sum(matrix[lbl].values())
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
        f1_scores.append(f1)
        per_class[lbl] = {
            "precision": round(precision, 4),
            "recall": round(recall, 4),
            "f1": round(f1, 4),
            "support": support,
        }

    accuracy = (correct / n) if n > 0 else 0.0
    macro_f1 = (sum(f1_scores) / len(f1_scores)) if f1_scores else 0.0

    return {
        "total_cases": n,
        "correct_predictions": correct,
        "accuracy": round(accuracy, 4),
        "macro_f1": round(macro_f1, 4),
        "labels": active_labels,
        "per_class": per_class,
        "confusion_matrix": matrix,
    }


def compute_article_overlap(expected_articles: list[str], predicted_articles: list[str]) -> dict[str, float | bool]:
    exp_set = set(expected_articles)
    pred_set = set(predicted_articles)
    union = exp_set | pred_set
    inter = exp_set & pred_set
    jaccard = (len(inter) / len(union)) if union else 1.0
    contained = exp_set.issubset(pred_set)
    return {"jaccard": round(jaccard, 4), "all_expected_present": contained}


def _call_openai_json(prompt: str, model: str, api_key: str) -> dict[str, Any]:
    payload = {
        "model": model,
        "temperature": 0,
        "response_format": {"type": "json_object"},
        "messages": [
            {"role": "system", "content": "Return only valid JSON adhering to the requested EU AI Act schema."},
            {"role": "user", "content": prompt},
        ],
    }
    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    content = data["choices"][0]["message"]["content"]
    return json.loads(content)


class BenchmarkRunner:
    """Runs reproducible EU AI Act benchmark evaluations using baseline or live OpenAI adapter."""

    def __init__(
        self,
        adapter: str = "baseline",
        strategy: str = "schema_constrained",
        model: str = "deterministic-rule-engine-v1",
        unstructured: bool = False,
    ) -> None:
        if adapter not in {"baseline", "openai"}:
            raise ValueError(f"Unsupported adapter: {adapter}")
        if strategy not in PROMPTING_STRATEGIES:
            raise ValueError(f"Unsupported strategy: {strategy}")
        self.adapter = adapter
        self.strategy = strategy
        self.model = model
        self.unstructured = unstructured

    def run(self, dataset: dict[str, Any]) -> dict[str, Any]:
        from aiact import ModelProfile, RiskClassifier

        classifier = RiskClassifier()
        cases = dataset["cases"]
        labels = dataset.get("labels", DEFAULT_LABELS)

        api_key = os.environ.get("OPENAI_API_KEY", "")
        if self.adapter == "openai" and not api_key:
            raise RuntimeError("OPENAI_API_KEY environment variable is required for --adapter openai.")

        y_true: list[str] = []
        y_pred: list[str] = []
        jaccards: list[float] = []
        containments = 0
        case_results: list[dict[str, Any]] = []

        for case in cases:
            if self.adapter == "baseline":
                profile = ModelProfile(**case["profile"])
                res = classifier.evaluate(profile)
                pred_tier = res.normalized_tier
                pred_articles = res.mandatory_articles
            else:
                prompt = build_prompt(case, self.strategy, unstructured=self.unstructured)
                parsed = _call_openai_json(prompt, self.model, api_key)
                pred_tier = str(parsed.get("predicted_tier", "minimal"))
                pred_articles = list(parsed.get("predicted_articles", []))

            exp_tier = case["expected_tier"]
            exp_articles = case["expected_articles"]
            overlap = compute_article_overlap(exp_articles, pred_articles)

            y_true.append(exp_tier)
            y_pred.append(pred_tier)
            jaccards.append(float(overlap["jaccard"]))
            if overlap["all_expected_present"]:
                containments += 1

            case_results.append(
                {
                    "id": case["id"],
                    "title": case["title"],
                    "sector": case["sector"],
                    "expected_tier": exp_tier,
                    "predicted_tier": pred_tier,
                    "tier_correct": exp_tier == pred_tier,
                    "expected_articles": exp_articles,
                    "predicted_articles": pred_articles,
                    "article_jaccard": overlap["jaccard"],
                    "all_expected_articles_present": overlap["all_expected_present"],
                }
            )

        metrics = compute_classification_metrics(y_true, y_pred, labels)
        mean_jaccard = round(sum(jaccards) / len(jaccards), 4) if jaccards else 0.0
        containment_rate = round(containments / len(cases), 4) if cases else 0.0

        return {
            "benchmark": dataset.get("dataset_name", "AIActEU Benchmark"),
            "dataset_version": dataset.get("version", "1.0.0"),
            "regulation": dataset.get("regulation", "Regulation (EU) 2024/1689"),
            "adapter": self.adapter,
            "strategy": self.strategy,
            "unstructured_prompt": self.unstructured,
            "model": self.model,
            "executed_at_utc": datetime.now(UTC).isoformat(),
            "metrics": {
                **metrics,
                "mean_article_jaccard": mean_jaccard,
                "article_containment_rate": containment_rate,
            },
            "cases": case_results,
        }


def render_markdown_report(report: dict[str, Any]) -> str:
    """Render a publication-ready Markdown evaluation report from a benchmark JSON dict."""
    m = report["metrics"]
    lines = [
        "# AIActEU Benchmark Evaluation Report",
        "",
        f"- **Dataset**: {report['benchmark']} (v{report['dataset_version']})",
        f"- **Regulation**: {report['regulation']}",
        f"- **Adapter / Model**: `{report['adapter']}` / `{report['model']}`",
        f"- **Strategy**: `{report['strategy']}`",
        f"- **Executed (UTC)**: `{report['executed_at_utc']}`",
        "",
        "## Summary Metrics",
        "",
        "| Metric | Value |",
        "|---|---:|",
        f"| Total Cases | {m['total_cases']} |",
        f"| Correct Tier Predictions | {m['correct_predictions']} / {m['total_cases']} |",
        f"| Accuracy | {m['accuracy'] * 100:.2f} % |",
        f"| Macro-F1 | {m['macro_f1']:.4f} |",
        f"| Mean Article Jaccard | {m['mean_article_jaccard']:.4f} |",
        f"| Article Containment Rate | {m['article_containment_rate'] * 100:.2f} % |",
        "",
        "## Per-Class Classification Metrics",
        "",
        "| Risk Tier | Precision | Recall | F1 | Support |",
        "|---|---:|---:|---:|---:|",
    ]
    for lbl in m["labels"]:
        c = m["per_class"][lbl]
        lines.append(f"| `{lbl}` | {c['precision']:.4f} | {c['recall']:.4f} | {c['f1']:.4f} | {c['support']} |")

    header_cols = " | ".join(f"`{lbl}`" for lbl in m["labels"])
    sep_cols = " | ".join("---:" for _ in m["labels"])
    lines.extend(
        [
            "",
            "## Confusion Matrix (Rows = Expected, Columns = Predicted)",
            "",
            f"| Expected \\ Predicted | {header_cols} |",
            f"|---|{sep_cols}|",
        ]
    )
    for true_lbl in m["labels"]:
        row_vals = " | ".join(str(m["confusion_matrix"][true_lbl][pred_lbl]) for pred_lbl in m["labels"])
        lines.append(f"| `{true_lbl}` | {row_vals} |")

    lines.extend(
        [
            "",
            "## Case-Level Results",
            "",
            "| Case | Sector | Expected | Predicted | Tier OK | Jaccard | Articles OK |",
            "|---|---|---|---|---|---|---|",
        ]
    )
    for r in report["cases"]:
        t_ok = "PASS" if r["tier_correct"] else "FAIL"
        a_ok = "PASS" if r["all_expected_articles_present"] else "FAIL"
        lines.append(
            f"| `{r['id']}` | {r['sector']} | `{r['expected_tier']}` | "
            f"`{r['predicted_tier']}` | {t_ok} | {r['article_jaccard']:.2f} | {a_ok} |"
        )

    return "\n".join(lines) + "\n"
