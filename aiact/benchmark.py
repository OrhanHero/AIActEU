"""Statistical benchmark engine & prompting-strategy harness for EU AI Act evaluation.

Phase 2 additions:
- OpenAI-compatible adapter (``openai_compatible``) for local runtimes such as Ollama,
  LM Studio or vLLM via a configurable ``base_url``.
- Genuine two-pass ``agentic_verifier`` (draft call + independent verification call).
- Case-specific statutory retrieval for ``rag_grounded`` (deterministic keyword scoring).
- Per-case latency and token telemetry, retry with exponential backoff.
- Multi-run comparison with McNemar discordance statistics.
"""

import json
import os
import re
import time
import urllib.error
import urllib.request
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

DEFAULT_LABELS = ["prohibited", "high_risk", "limited_transparency", "minimal"]

LIVE_ADAPTERS = frozenset({"openai", "openai_compatible"})
SUPPORTED_ADAPTERS = frozenset({"baseline"}) | LIVE_ADAPTERS

DEFAULT_BASE_URLS: dict[str, str] = {
    "openai": "https://api.openai.com/v1",
    "openai_compatible": "http://localhost:11434/v1",
}

# Seconds of the first retry delay; doubled per attempt. Tests may set this to 0.
RETRY_BASE_DELAY_SECONDS = 1.0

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
        "label": "RAG-Grounded (case-specific statutory retrieval)",
        "description": "Retrieves the most relevant Regulation (EU) 2024/1689 provisions per case and grounds the answer in them.",
    },
    "agentic_verifier": {
        "label": "Agentic Two-Pass Verifier",
        "description": "Pass 1 drafts a classification; Pass 2 independently verifies it against Art. 5, Annex III, "
        "Art. 6(3), Art. 27 and Art. 50 and may revise it.",
    },
}

# Condensed, paraphrased statutory digest of Regulation (EU) 2024/1689 used for retrieval.
EU_AI_ACT_STATUTORY_CHUNKS: list[dict[str, Any]] = [
    {
        "id": "art5",
        "article": "Article 5",
        "title": "Prohibited AI practices",
        "text": "Prohibits subliminal or manipulative techniques, exploitation of vulnerabilities, social scoring, "
        "untargeted scraping of facial images, emotion recognition in the workplace and education, biometric "
        "categorisation inferring sensitive traits, and real-time remote biometric identification in public spaces.",
        "keywords": [
            "emotion", "workplace", "social scoring", "scoring of citizens", "subliminal", "manipulat",
            "facial", "scraping", "biometric", "sensitive", "categoris", "categoriz", "prohibited",
            "emotionserkennung", "gesichts",
        ],
    },
    {
        "id": "art6_3",
        "article": "Article 6(3)-(4) & Article 49(2)",
        "title": "Derogation for narrow procedural Annex III tasks",
        "text": "An Annex III system is not high-risk if it performs a narrow procedural task, improves the result "
        "of a previously completed human activity, detects decision patterns without replacing human assessment, "
        "or performs a preparatory task, and does not materially influence the decision outcome. The provider "
        "must document the assessment (Art. 6(4)) and register the system in the EU database (Art. 49(2)).",
        "keywords": [
            "procedural", "preparatory", "formatting", "format", "typo", "spelling", "scheduling", "narrow",
            "pdf", "completeness", "without material", "no influence", "derogation", "art. 6(3)",
            "vorbereit", "formatprüf", "rechtschreib",
        ],
    },
    {
        "id": "annex3",
        "article": "Annex III / Articles 9-15",
        "title": "High-risk AI systems",
        "text": "High-risk areas include biometrics, critical infrastructure, education and vocational training, "
        "employment, recruitment and worker management, access to essential private and public services "
        "(creditworthiness, life and health insurance pricing, public benefits), law enforcement, migration and "
        "administration of justice. Providers must implement risk management (Art. 9), data governance (Art. 10), "
        "technical documentation (Art. 11), logging (Art. 12), transparency to deployers (Art. 13), human "
        "oversight (Art. 14) and accuracy/robustness/cybersecurity (Art. 15).",
        "keywords": [
            "recruit", "cv", "candidate", "applicant", "hiring", "employee", "worker", "promotion",
            "termination", "credit", "loan", "creditworth", "insurance", "pricing", "premium", "benefit",
            "public service", "critical infrastructure", "energy", "water", "grid", "education", "exam",
            "student", "law enforcement", "tax risk", "audit scoring", "autonomous", "bewerb", "kredit",
            "versicherung", "personal",
        ],
    },
    {
        "id": "art27",
        "article": "Articles 26-27",
        "title": "Deployer obligations & fundamental rights impact assessment",
        "text": "Deployers must use high-risk systems according to instructions, assign competent human oversight, "
        "monitor operation and keep logs. Bodies governed by public law, private entities providing public "
        "services, and deployers of creditworthiness or life/health insurance pricing systems must perform a "
        "fundamental rights impact assessment (FRIA) before first use (Art. 27).",
        "keywords": [
            "credit", "creditworth", "loan", "insurance", "public authority", "public body", "municipal",
            "public service", "benefit", "bank", "lender", "fria", "fundamental rights", "behörde", "kommun",
        ],
    },
    {
        "id": "art50",
        "article": "Article 50",
        "title": "Transparency obligations",
        "text": "Providers must ensure people are informed when interacting with an AI system (e.g. chatbots) and "
        "that synthetic audio, image, video and text outputs are marked in a machine-readable format. Deployers "
        "of deepfakes or AI-generated text published on matters of public interest must disclose this.",
        "keywords": [
            "chatbot", "assistant", "generative", "generated", "draft", "briefing", "newsletter", "summary",
            "summar", "synthetic", "deepfake", "text generation", "llm", "client-facing", "faq", "report draft",
            "mandanten", "entwurf",
        ],
    },
    {
        "id": "gpai",
        "article": "Articles 51-55",
        "title": "General-purpose AI models",
        "text": "Providers of general-purpose AI models must maintain technical documentation, provide information "
        "to downstream providers, adopt a copyright policy and publish a training-content summary (Art. 53). "
        "Models trained with more than 10^25 FLOPs are presumed to carry systemic risk (Art. 51) with additional "
        "evaluation, incident reporting and cybersecurity duties (Art. 55).",
        "keywords": [
            "foundation model", "general-purpose", "gpai", "flops", "pretrain", "fine-tun", "model provider",
            "open-weight", "training data", "copyright",
        ],
    },
    {
        "id": "art111",
        "article": "Article 111",
        "title": "Transitional provisions for systems already on the market",
        "text": "AI systems placed on the market before the application dates are subject to the Regulation when "
        "they undergo significant changes in design; GPAI models placed on the market before 2 August 2025 must "
        "comply by 2 August 2027.",
        "keywords": ["legacy", "existing system", "already deployed", "significant change", "transition", "bestand"],
    },
]

_ALWAYS_INCLUDED_CHUNK_IDS = ("art5",)


def load_benchmark_dataset(dataset_path: str | Path = "benchmarks/sme_compliance_eval_v1.json") -> dict[str, Any]:
    path = Path(dataset_path)
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def _case_search_text(case: dict[str, Any]) -> str:
    parts = [
        str(case.get("title", "")),
        str(case.get("sector", "")),
        str(case.get("description_en", "")),
        str(case.get("description_de", "")),
    ]
    profile = case.get("profile") or {}
    if isinstance(profile, dict):
        parts.append(str(profile.get("domain", "")).replace("_", " "))
        if profile.get("prohibited_practice"):
            parts.append(str(profile["prohibited_practice"]).replace("_", " "))
        if profile.get("annex_iii_derogation_art6_3"):
            parts.append("derogation art. 6(3) procedural")
        if profile.get("public_authority_or_credit_deployer"):
            parts.append("public authority fria")
        if profile.get("generative_ai"):
            parts.append("generative")
        if profile.get("autonomous_decision_making"):
            parts.append("autonomous")
        if profile.get("biometric_identification"):
            parts.append("biometric")
    return " ".join(parts).lower()


def retrieve_statutory_chunks(case: dict[str, Any], top_k: int = 4) -> list[dict[str, str]]:
    """Return the ``top_k`` most relevant statutory chunks for a case (deterministic keyword scoring).

    Article 5 is always included so that prohibited practices are screened in every grounded prompt.
    """
    text = _case_search_text(case)
    scored: list[tuple[int, int, dict[str, Any]]] = []
    for order, chunk in enumerate(EU_AI_ACT_STATUTORY_CHUNKS):
        score = sum(1 for kw in chunk["keywords"] if kw in text)
        scored.append((score, order, chunk))

    ranked = sorted(scored, key=lambda item: (-item[0], item[1]))
    selected: list[dict[str, Any]] = [c for s, _, c in ranked if s > 0][: max(top_k, 1)]

    for chunk_id in _ALWAYS_INCLUDED_CHUNK_IDS:
        if not any(c["id"] == chunk_id for c in selected):
            forced = next(c for c in EU_AI_ACT_STATUTORY_CHUNKS if c["id"] == chunk_id)
            selected = [forced, *selected][: max(top_k, 1)]

    return [{"id": c["id"], "article": c["article"], "title": c["title"], "text": c["text"]} for c in selected]


def _format_statutory_digest(chunks: list[dict[str, str]]) -> str:
    return "\n".join(f"[{c['article']}] {c['title']}: {c['text']}" for c in chunks)


def _case_block(case: dict[str, Any], unstructured: bool) -> str:
    if unstructured:
        return (
            f"Case ID: {case['id']}\n"
            f"Sector: {case['sector']}\n"
            f"Title: {case['title']}\n"
            f"Description (EN): {case.get('description_en', '')}\n"
            f"Description (DE): {case.get('description_de', '')}"
        )
    return (
        f"Case ID: {case['id']}\n"
        f"Sector: {case['sector']}\n"
        f"Title: {case['title']}\n"
        f"Description: {case.get('description_en') or case.get('description_de', '')}\n"
        f"Structured Profile: {json.dumps(case['profile'], ensure_ascii=False)}"
    )


def build_prompt(
    case: dict[str, Any],
    strategy: str = "schema_constrained",
    unstructured: bool = False,
) -> str:
    """Build a reproducible evaluation prompt for a benchmark case and prompting strategy."""
    if strategy not in PROMPTING_STRATEGIES:
        raise ValueError(f"Unknown prompting strategy: {strategy}")

    case_block = _case_block(case, unstructured)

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
            "Example 4 (minimal): spam filter -> [] (no specific obligations)\n"
            "Return JSON with keys predicted_tier, predicted_articles, rationale.\n\n"
            f"{case_block}"
        )

    if strategy == "rag_grounded":
        digest = _format_statutory_digest(retrieve_statutory_chunks(case))
        return (
            "Use ONLY the following retrieved Regulation (EU) 2024/1689 provisions to classify the case.\n\n"
            f"Retrieved Statutory Provisions:\n{digest}\n\n"
            "Return JSON with keys predicted_tier, predicted_articles, citation, rationale.\n\n"
            f"{case_block}"
        )

    if strategy == "agentic_verifier":
        return (
            "Pass 1 (Draft): Evaluate prohibited practices (Art. 5), Annex III high-risk triggers (Art. 9-15, 27), "
            "Art. 6(3) derogations and transparency duties (Art. 50). Produce a draft classification that will be "
            "independently verified in a second pass.\n"
            "Return JSON with keys predicted_tier, predicted_articles, rationale.\n\n"
            f"{case_block}"
        )

    return (
        "You are an EU AI Act compliance evaluator. Classify the case strictly into one of "
        "['prohibited', 'high_risk', 'limited_transparency', 'minimal']. "
        "Respond with a valid JSON object matching:\n"
        '{"predicted_tier": "...", "predicted_articles": ["Article ..."], "rationale": "..."}\n\n'
        f"{case_block}"
    )


def build_verifier_prompt(case: dict[str, Any], draft: dict[str, Any], unstructured: bool = False) -> str:
    """Build the independent Pass-2 verification prompt for the ``agentic_verifier`` strategy."""
    digest = _format_statutory_digest(retrieve_statutory_chunks(case, top_k=5))
    draft_json = json.dumps(
        {
            "predicted_tier": draft.get("predicted_tier"),
            "predicted_articles": draft.get("predicted_articles", []),
            "rationale": draft.get("rationale", ""),
        },
        ensure_ascii=False,
    )
    return (
        "Pass 2 (Verify): You are an independent EU AI Act reviewer. Critically check the draft classification "
        "below against the retrieved provisions. Apply these checks in order:\n"
        "1. Art. 5: Is any prohibited practice present? If yes, the tier must be 'prohibited'.\n"
        "2. Annex III: Does the use case fall into a listed high-risk area with material influence on decisions?\n"
        "3. Art. 6(3): Is it only a narrow procedural/preparatory task without material influence? If yes, it is "
        "NOT high_risk (document Art. 6(3), 6(4), 49(2)).\n"
        "4. Art. 27: Is a FRIA required (credit, insurance pricing, public bodies/services)?\n"
        "5. Art. 50: Are transparency duties triggered (chatbot or generative output)? Avoid over-classification "
        "of minimal-risk systems and cite only articles supported by the case.\n\n"
        f"Retrieved Statutory Provisions:\n{digest}\n\n"
        f"Draft Classification (Pass 1):\n{draft_json}\n\n"
        "Return JSON with keys predicted_tier, predicted_articles, verification_checks, revised (true/false), "
        "rationale.\n\n"
        f"{_case_block(case, unstructured)}"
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


_FENCE_RE = re.compile(r"^\s*```(?:json)?\s*(.*?)\s*```\s*$", re.DOTALL | re.IGNORECASE)


def _parse_json_content(content: str) -> dict[str, Any]:
    """Parse model output as JSON, tolerating markdown code fences and leading/trailing prose."""
    text = content.strip()
    fenced = _FENCE_RE.match(text)
    if fenced:
        text = fenced.group(1).strip()
    try:
        parsed = json.loads(text)
    except json.JSONDecodeError:
        start, end = text.find("{"), text.rfind("}")
        if start == -1 or end <= start:
            raise
        parsed = json.loads(text[start : end + 1])
    if not isinstance(parsed, dict):
        raise ValueError("Model response is not a JSON object.")
    return parsed


def _is_retryable(error: Exception) -> bool:
    if isinstance(error, urllib.error.HTTPError):
        return error.code == 429 or 500 <= error.code < 600
    return isinstance(error, (urllib.error.URLError, TimeoutError, ConnectionError))


def _call_chat_completion_json(
    prompt: str,
    model: str,
    api_key: str,
    base_url: str,
    timeout: int = 60,
    max_retries: int = 2,
) -> tuple[dict[str, Any], dict[str, int]]:
    """Call an OpenAI-compatible ``/chat/completions`` endpoint and return (parsed_json, token_usage)."""
    payload = {
        "model": model,
        "temperature": 0,
        "response_format": {"type": "json_object"},
        "messages": [
            {"role": "system", "content": "Return only valid JSON adhering to the requested EU AI Act schema."},
            {"role": "user", "content": prompt},
        ],
    }
    endpoint = f"{base_url.rstrip('/')}/chat/completions"
    body = json.dumps(payload).encode("utf-8")
    headers = {"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"}

    attempt = 0
    while True:
        try:
            req = urllib.request.Request(endpoint, data=body, headers=headers, method="POST")
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            break
        except Exception as error:  # noqa: BLE001 - re-raised when not retryable
            if attempt >= max_retries or not _is_retryable(error):
                raise
            time.sleep(RETRY_BASE_DELAY_SECONDS * (2**attempt))
            attempt += 1

    content = data["choices"][0]["message"]["content"]
    usage_raw = data.get("usage") or {}
    usage = {
        "prompt_tokens": int(usage_raw.get("prompt_tokens", 0) or 0),
        "completion_tokens": int(usage_raw.get("completion_tokens", 0) or 0),
        "total_tokens": int(usage_raw.get("total_tokens", 0) or 0),
    }
    if usage["total_tokens"] == 0:
        usage["total_tokens"] = usage["prompt_tokens"] + usage["completion_tokens"]
    return _parse_json_content(content), usage


def _normalize_tier(value: Any) -> str:
    tier = str(value or "minimal").strip().lower().replace("-", "_").replace(" ", "_")
    aliases = {"high": "high_risk", "limited": "limited_transparency", "transparency": "limited_transparency"}
    return aliases.get(tier, tier)


class BenchmarkRunner:
    """Runs reproducible EU AI Act benchmark evaluations (baseline, OpenAI or OpenAI-compatible adapters)."""

    def __init__(
        self,
        adapter: str = "baseline",
        strategy: str = "schema_constrained",
        model: str = "deterministic-rule-engine-v1",
        unstructured: bool = False,
        base_url: str | None = None,
        timeout: int = 60,
        max_retries: int = 2,
    ) -> None:
        if adapter not in SUPPORTED_ADAPTERS:
            raise ValueError(f"Unsupported adapter: {adapter}")
        if strategy not in PROMPTING_STRATEGIES:
            raise ValueError(f"Unsupported strategy: {strategy}")
        self.adapter = adapter
        self.strategy = strategy
        self.model = model
        self.unstructured = unstructured
        self.base_url = base_url or DEFAULT_BASE_URLS.get(adapter, "")
        self.timeout = timeout
        self.max_retries = max_retries

    def _resolve_api_key(self) -> str:
        if self.adapter == "openai":
            api_key = os.environ.get("OPENAI_API_KEY", "")
            if not api_key:
                raise RuntimeError("OPENAI_API_KEY environment variable is required for --adapter openai.")
            return api_key
        if self.adapter == "openai_compatible":
            return os.environ.get("LLM_API_KEY") or os.environ.get("OPENAI_API_KEY") or "ollama"
        return ""

    def _call(self, prompt: str, api_key: str) -> tuple[dict[str, Any], dict[str, int], float]:
        started = time.perf_counter()
        parsed, usage = _call_chat_completion_json(
            prompt,
            self.model,
            api_key,
            self.base_url,
            timeout=self.timeout,
            max_retries=self.max_retries,
        )
        return parsed, usage, (time.perf_counter() - started) * 1000.0

    def run(self, dataset: dict[str, Any]) -> dict[str, Any]:
        from aiact import ModelProfile, RiskClassifier

        classifier = RiskClassifier()
        cases = dataset["cases"]
        labels = dataset.get("labels", DEFAULT_LABELS)
        api_key = self._resolve_api_key()

        y_true: list[str] = []
        y_pred: list[str] = []
        jaccards: list[float] = []
        latencies: list[float] = []
        containments = 0
        revisions = 0
        verified_cases = 0
        totals = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
        case_results: list[dict[str, Any]] = []

        for case in cases:
            usage = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
            latency_ms = 0.0
            passes = 1
            draft_tier: str | None = None

            if self.adapter == "baseline":
                started = time.perf_counter()
                profile = ModelProfile(**case["profile"])
                res = classifier.evaluate(profile)
                pred_tier = res.normalized_tier
                pred_articles = list(res.mandatory_articles)
                latency_ms = (time.perf_counter() - started) * 1000.0
            else:
                prompt = build_prompt(case, self.strategy, unstructured=self.unstructured)
                parsed, call_usage, call_ms = self._call(prompt, api_key)
                latency_ms += call_ms
                for key in usage:
                    usage[key] += call_usage[key]

                if self.strategy == "agentic_verifier":
                    draft_tier = _normalize_tier(parsed.get("predicted_tier"))
                    verify_prompt = build_verifier_prompt(case, parsed, unstructured=self.unstructured)
                    verified, verify_usage, verify_ms = self._call(verify_prompt, api_key)
                    latency_ms += verify_ms
                    for key in usage:
                        usage[key] += verify_usage[key]
                    passes = 2
                    verified_cases += 1
                    parsed = verified

                pred_tier = _normalize_tier(parsed.get("predicted_tier"))
                raw_articles = parsed.get("predicted_articles", [])
                pred_articles = [str(a) for a in raw_articles] if isinstance(raw_articles, list) else []

            exp_tier = case["expected_tier"]
            exp_articles = case["expected_articles"]
            overlap = compute_article_overlap(exp_articles, pred_articles)

            y_true.append(exp_tier)
            y_pred.append(pred_tier)
            jaccards.append(float(overlap["jaccard"]))
            latencies.append(latency_ms)
            if overlap["all_expected_present"]:
                containments += 1
            for key in totals:
                totals[key] += usage[key]

            result: dict[str, Any] = {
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
                "latency_ms": round(latency_ms, 2),
                "prompt_tokens": usage["prompt_tokens"],
                "completion_tokens": usage["completion_tokens"],
                "total_tokens": usage["total_tokens"],
                "passes": passes,
            }
            if draft_tier is not None:
                changed = draft_tier != pred_tier
                revisions += int(changed)
                result["draft_tier"] = draft_tier
                result["verifier_changed_tier"] = changed
            case_results.append(result)

        metrics = compute_classification_metrics(y_true, y_pred, labels)
        mean_jaccard = round(sum(jaccards) / len(jaccards), 4) if jaccards else 0.0
        containment_rate = round(containments / len(cases), 4) if cases else 0.0
        mean_latency = round(sum(latencies) / len(latencies), 2) if latencies else 0.0

        report: dict[str, Any] = {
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
                "mean_latency_ms": mean_latency,
                "total_prompt_tokens": totals["prompt_tokens"],
                "total_completion_tokens": totals["completion_tokens"],
                "total_tokens": totals["total_tokens"],
                "verifier_revision_rate": round(revisions / verified_cases, 4) if verified_cases else 0.0,
            },
            "cases": case_results,
        }
        if self.adapter in LIVE_ADAPTERS:
            report["base_url"] = self.base_url
        return report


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
    ]
    total_tokens = int(m.get("total_tokens", 0) or 0)
    if report.get("adapter") in LIVE_ADAPTERS or total_tokens > 0:
        lines.extend(
            [
                f"| Mean Latency per Case | {float(m.get('mean_latency_ms', 0.0)):.2f} ms |",
                f"| Prompt / Completion Tokens | {m.get('total_prompt_tokens', 0)} / "
                f"{m.get('total_completion_tokens', 0)} |",
                f"| Total Tokens | {total_tokens} |",
            ]
        )
        if report.get("strategy") == "agentic_verifier":
            lines.append(f"| Verifier Revision Rate | {float(m.get('verifier_revision_rate', 0.0)) * 100:.2f} % |")

    lines.extend(
        [
            "",
            "## Per-Class Classification Metrics",
            "",
            "| Risk Tier | Precision | Recall | F1 | Support |",
            "|---|---:|---:|---:|---:|",
        ]
    )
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


def _run_label(report: dict[str, Any], index: int) -> str:
    return f"R{index + 1}: {report.get('model', '?')} / {report.get('strategy', '?')}"


def compare_benchmark_reports(reports: list[dict[str, Any]]) -> dict[str, Any]:
    """Compare two or more benchmark reports (summary table + pairwise McNemar tests on aligned cases)."""
    if len(reports) < 2:
        raise ValueError("At least two benchmark reports are required for a comparison.")

    runs: list[dict[str, Any]] = []
    for idx, report in enumerate(reports):
        m = report.get("metrics", {})
        runs.append(
            {
                "run": f"R{idx + 1}",
                "label": _run_label(report, idx),
                "model": report.get("model"),
                "adapter": report.get("adapter"),
                "strategy": report.get("strategy"),
                "unstructured_prompt": report.get("unstructured_prompt", False),
                "accuracy": m.get("accuracy", 0.0),
                "macro_f1": m.get("macro_f1", 0.0),
                "mean_article_jaccard": m.get("mean_article_jaccard", 0.0),
                "article_containment_rate": m.get("article_containment_rate", 0.0),
                "mean_latency_ms": m.get("mean_latency_ms", 0.0),
                "total_tokens": m.get("total_tokens", 0),
            }
        )

    pairwise: list[dict[str, Any]] = []
    for i in range(len(reports)):
        for j in range(i + 1, len(reports)):
            correct_i = {c["id"]: bool(c["tier_correct"]) for c in reports[i].get("cases", [])}
            correct_j = {c["id"]: bool(c["tier_correct"]) for c in reports[j].get("cases", [])}
            shared = sorted(set(correct_i) & set(correct_j))
            b = sum(1 for cid in shared if correct_i[cid] and not correct_j[cid])
            c = sum(1 for cid in shared if not correct_i[cid] and correct_j[cid])
            chi2 = ((abs(b - c) - 1) ** 2 / (b + c)) if (b + c) > 0 else 0.0
            pairwise.append(
                {
                    "run_a": f"R{i + 1}",
                    "run_b": f"R{j + 1}",
                    "aligned_cases": len(shared),
                    "b_a_correct_b_wrong": b,
                    "c_a_wrong_b_correct": c,
                    "mcnemar_chi2_cc": round(chi2, 4),
                    "significant_at_0_05": chi2 > 3.841,
                }
            )

    return {
        "comparison_generated_at_utc": datetime.now(UTC).isoformat(),
        "runs": runs,
        "pairwise_mcnemar": pairwise,
        "note": "McNemar test with continuity correction (df=1, critical value 3.841 at alpha=0.05) "
        "on tier correctness of aligned case IDs.",
    }


def render_comparison_markdown(comparison: dict[str, Any]) -> str:
    """Render a Markdown comparison table for multiple benchmark runs."""
    lines = [
        "# AIActEU Multi-Run Benchmark Comparison",
        "",
        f"- **Generated (UTC)**: `{comparison['comparison_generated_at_utc']}`",
        "",
        "## Run Summary",
        "",
        "| Run | Model | Adapter | Strategy | Accuracy | Macro-F1 | Mean Jaccard | Containment | "
        "Mean Latency (ms) | Total Tokens |",
        "|---|---|---|---|---:|---:|---:|---:|---:|---:|",
    ]
    for r in comparison["runs"]:
        lines.append(
            f"| {r['run']} | `{r['model']}` | `{r['adapter']}` | `{r['strategy']}` | "
            f"{float(r['accuracy']) * 100:.2f} % | {float(r['macro_f1']):.4f} | "
            f"{float(r['mean_article_jaccard']):.4f} | {float(r['article_containment_rate']) * 100:.2f} % | "
            f"{float(r['mean_latency_ms']):.2f} | {int(r['total_tokens'] or 0)} |"
        )
    lines.extend(
        [
            "",
            "## Pairwise McNemar Tests (Tier Correctness)",
            "",
            "| Pair | Aligned Cases | b (A✓ B✗) | c (A✗ B✓) | χ² (cc) | p < 0.05 |",
            "|---|---:|---:|---:|---:|---|",
        ]
    )
    for p in comparison["pairwise_mcnemar"]:
        sig = "yes" if p["significant_at_0_05"] else "no"
        lines.append(
            f"| {p['run_a']} vs. {p['run_b']} | {p['aligned_cases']} | {p['b_a_correct_b_wrong']} | "
            f"{p['c_a_wrong_b_correct']} | {p['mcnemar_chi2_cc']:.4f} | {sig} |"
        )
    lines.extend(["", f"_{comparison['note']}_", ""])
    return "\n".join(lines)
