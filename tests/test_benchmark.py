"""Unit tests for the 32-case EU AI Act statistical benchmark & prompting engine."""

from aiact import (
    PROMPTING_STRATEGIES,
    BenchmarkRunner,
    ModelProfile,
    RiskClassifier,
    build_prompt,
    compute_classification_metrics,
    load_benchmark_dataset,
    render_markdown_report,
)


def test_benchmark_dataset_integrity() -> None:
    dataset = load_benchmark_dataset()
    cases = dataset["cases"]
    assert len(cases) == 32
    ids = {c["id"] for c in cases}
    assert len(ids) == 32
    expected_labels = {"prohibited", "high_risk", "limited_transparency", "minimal"}
    assert {c["expected_tier"] for c in cases} == expected_labels


def test_baseline_benchmark_run_and_confusion_matrix() -> None:
    dataset = load_benchmark_dataset()
    report = BenchmarkRunner(adapter="baseline").run(dataset)
    metrics = report["metrics"]

    assert metrics["total_cases"] == 32
    assert metrics["accuracy"] == 1.0
    assert metrics["macro_f1"] == 1.0
    assert metrics["article_containment_rate"] == 1.0
    assert report["unstructured_prompt"] is False

    row_sums = sum(sum(row.values()) for row in metrics["confusion_matrix"].values())
    assert row_sums == 32

    md = render_markdown_report(report)
    assert "## Confusion Matrix" in md
    assert "CASE-01" in md
    assert "CASE-32" in md


def test_prohibited_practices_and_fria_taxonomy() -> None:
    classifier = RiskClassifier()

    emotion_res = classifier.evaluate(
        ModelProfile(domain="worker_management", prohibited_practice="workplace_emotion_recognition")
    )
    assert emotion_res.normalized_tier == "prohibited"
    assert "Article 5" in emotion_res.mandatory_articles

    social_res = classifier.evaluate(
        ModelProfile(domain="customer_scoring", prohibited_practice="social_scoring")
    )
    assert social_res.normalized_tier == "prohibited"
    assert "Article 5" in social_res.mandatory_articles

    credit_res = classifier.evaluate(
        ModelProfile(
            domain="creditworthiness_scoring",
            autonomous_decision_making=True,
            public_authority_or_credit_deployer=True,
        )
    )
    assert credit_res.normalized_tier == "high_risk"
    assert credit_res.fria_required is True
    assert "Article 27" in credit_res.mandatory_articles


def test_art6_3_derogation_reduces_high_risk_with_documentation_duties() -> None:
    classifier = RiskClassifier()

    minimal_exc = classifier.evaluate(
        ModelProfile(
            domain="recruitment_and_hr",
            autonomous_decision_making=False,
            annex_iii_derogation_art6_3=True,
        )
    )
    assert minimal_exc.normalized_tier == "minimal"
    assert minimal_exc.art6_3_exception_applied is True
    assert "Article 6(3)" in minimal_exc.mandatory_articles
    assert "Article 6(4)" in minimal_exc.mandatory_articles
    assert "Article 49(2)" in minimal_exc.mandatory_articles

    genai_exc = classifier.evaluate(
        ModelProfile(
            domain="creditworthiness_scoring",
            autonomous_decision_making=False,
            annex_iii_derogation_art6_3=True,
            generative_ai=True,
        )
    )
    assert genai_exc.normalized_tier == "limited_transparency"
    assert genai_exc.art6_3_exception_applied is True
    assert "Article 50" in genai_exc.mandatory_articles


def test_prompt_builders_cover_all_five_strategies() -> None:
    dataset = load_benchmark_dataset()
    sample_case = dataset["cases"][0]
    assert len(PROMPTING_STRATEGIES) == 5
    for strategy in PROMPTING_STRATEGIES:
        prompt = build_prompt(sample_case, strategy)
        assert sample_case["id"] in prompt
        assert "JSON" in prompt
        assert "Structured Profile:" in prompt


def test_unstructured_prompt_omits_profile_flags() -> None:
    dataset = load_benchmark_dataset()
    sample_case = dataset["cases"][24]
    unstructured_prompt = build_prompt(sample_case, "rag_grounded", unstructured=True)
    assert "Structured Profile:" not in unstructured_prompt
    assert "annex_iii_derogation_art6_3" not in unstructured_prompt
    assert "Description (EN):" in unstructured_prompt
    assert "Description (DE):" in unstructured_prompt


def test_metrics_computation_imperfect_predictions() -> None:
    metrics = compute_classification_metrics(
        y_true=["prohibited", "high_risk", "minimal", "limited_transparency"],
        y_pred=["prohibited", "minimal", "minimal", "limited_transparency"],
    )
    assert metrics["accuracy"] == 0.75
    assert metrics["confusion_matrix"]["high_risk"]["minimal"] == 1


# ---------------------------------------------------------------------------
# Phase 2: OpenAI-compatible adapter, two-pass verifier, retrieval, comparison
# (all network calls are mocked - no real HTTP requests are made)
# ---------------------------------------------------------------------------

import json as _json  # noqa: E402
import sys as _sys  # noqa: E402

import pytest  # noqa: E402

import aiact.benchmark as bench  # noqa: E402
from aiact import (  # noqa: E402
    build_verifier_prompt,
    compare_benchmark_reports,
    render_comparison_markdown,
    retrieve_statutory_chunks,
)


def _mini_dataset(n: int = 3) -> dict:
    dataset = load_benchmark_dataset()
    return {**dataset, "cases": dataset["cases"][:n]}


def test_openai_compatible_adapter_uses_base_url_and_records_telemetry(monkeypatch: pytest.MonkeyPatch) -> None:
    calls: list[dict] = []

    def fake_call(prompt, model, api_key, base_url, timeout=60, max_retries=2):
        calls.append({"model": model, "api_key": api_key, "base_url": base_url})
        return {"predicted_tier": "minimal", "predicted_articles": []}, {
            "prompt_tokens": 100,
            "completion_tokens": 20,
            "total_tokens": 120,
        }

    monkeypatch.delenv("LLM_API_KEY", raising=False)
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.setattr(bench, "_call_chat_completion_json", fake_call)

    runner = BenchmarkRunner(
        adapter="openai_compatible",
        strategy="schema_constrained",
        model="qwen2.5:14b",
        base_url="http://localhost:11434/v1",
    )
    report = runner.run(_mini_dataset(3))

    assert len(calls) == 3
    assert all(c["base_url"] == "http://localhost:11434/v1" for c in calls)
    assert all(c["api_key"] == "ollama" for c in calls)
    assert report["base_url"] == "http://localhost:11434/v1"
    assert report["metrics"]["total_tokens"] == 360
    assert report["metrics"]["total_prompt_tokens"] == 300
    assert all(c["passes"] == 1 and c["total_tokens"] == 120 for c in report["cases"])
    assert "Total Tokens" in render_markdown_report(report)


def test_openai_adapter_requires_api_key(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    with pytest.raises(RuntimeError):
        BenchmarkRunner(adapter="openai", model="gpt-4o-mini").run(_mini_dataset(1))


def test_agentic_verifier_performs_two_real_passes(monkeypatch: pytest.MonkeyPatch) -> None:
    prompts: list[str] = []

    def fake_call(prompt, model, api_key, base_url, timeout=60, max_retries=2):
        prompts.append(prompt)
        if prompt.startswith("Pass 2"):
            return {"predicted_tier": "prohibited", "predicted_articles": ["Article 5"], "revised": True}, {
                "prompt_tokens": 200,
                "completion_tokens": 30,
                "total_tokens": 230,
            }
        return {"predicted_tier": "high_risk", "predicted_articles": ["Article 9"]}, {
            "prompt_tokens": 150,
            "completion_tokens": 25,
            "total_tokens": 175,
        }

    monkeypatch.setattr(bench, "_call_chat_completion_json", fake_call)
    runner = BenchmarkRunner(adapter="openai_compatible", strategy="agentic_verifier", model="llama3.1:8b")
    report = runner.run(_mini_dataset(2))

    assert len(prompts) == 4  # two calls per case
    assert sum(1 for p in prompts if p.startswith("Pass 2")) == 2
    for case in report["cases"]:
        assert case["passes"] == 2
        assert case["draft_tier"] == "high_risk"
        assert case["predicted_tier"] == "prohibited"
        assert case["verifier_changed_tier"] is True
        assert case["total_tokens"] == 405
    assert report["metrics"]["verifier_revision_rate"] == 1.0
    assert report["metrics"]["total_tokens"] == 810


def test_verifier_prompt_contains_draft_and_checks() -> None:
    case = load_benchmark_dataset()["cases"][0]
    prompt = build_verifier_prompt(case, {"predicted_tier": "minimal", "predicted_articles": []})
    assert prompt.startswith("Pass 2")
    assert "Art. 6(3)" in prompt
    assert '"predicted_tier": "minimal"' in prompt
    assert case["id"] in prompt


def test_statutory_retrieval_is_case_specific() -> None:
    cases = load_benchmark_dataset()["cases"]

    prohibited = next(c for c in cases if c["expected_tier"] == "prohibited")
    assert any(ch["id"] == "art5" for ch in retrieve_statutory_chunks(prohibited))

    derogation = next(c for c in cases if c["profile"].get("annex_iii_derogation_art6_3"))
    assert any(ch["id"] == "art6_3" for ch in retrieve_statutory_chunks(derogation))

    fria_case = {
        "id": "X-FRIA",
        "title": "Consumer creditworthiness scoring for a regional bank",
        "sector": "Finance",
        "description_en": "Automated loan approval with credit scores.",
        "profile": {"domain": "creditworthiness_scoring", "public_authority_or_credit_deployer": True},
    }
    ids = [ch["id"] for ch in retrieve_statutory_chunks(fria_case)]
    assert "art27" in ids
    assert "annex3" in ids

    rag_prompt = build_prompt(fria_case, "rag_grounded")
    assert "Retrieved Statutory Provisions" in rag_prompt
    assert "Article 27" in rag_prompt or "Articles 26-27" in rag_prompt


def test_parse_json_content_handles_markdown_fences() -> None:
    parsed = bench._parse_json_content('```json\n{"predicted_tier": "minimal", "predicted_articles": []}\n```')
    assert parsed["predicted_tier"] == "minimal"
    parsed_prose = bench._parse_json_content('Here you go: {"predicted_tier": "high_risk"} Thanks.')
    assert parsed_prose["predicted_tier"] == "high_risk"


def test_compare_benchmark_reports_mcnemar() -> None:
    baseline = BenchmarkRunner(adapter="baseline").run(load_benchmark_dataset())
    degraded = _json.loads(_json.dumps(baseline))
    degraded["model"] = "mock-llm"
    degraded["strategy"] = "zero_shot"
    for case in degraded["cases"][:6]:
        case["tier_correct"] = False

    comparison = compare_benchmark_reports([baseline, degraded])
    assert len(comparison["runs"]) == 2
    pair = comparison["pairwise_mcnemar"][0]
    assert pair["aligned_cases"] == 32
    assert pair["b_a_correct_b_wrong"] == 6
    assert pair["c_a_wrong_b_correct"] == 0
    assert pair["mcnemar_chi2_cc"] == round((6 - 1) ** 2 / 6, 4)
    assert pair["significant_at_0_05"] is True

    md = render_comparison_markdown(comparison)
    assert "Pairwise McNemar" in md
    assert "mock-llm" in md

    with pytest.raises(ValueError):
        compare_benchmark_reports([baseline])


def test_cli_config_honours_all_profile_fields(tmp_path, monkeypatch: pytest.MonkeyPatch) -> None:
    from aiact import cli

    def run_cli(config: dict) -> dict:
        cfg = tmp_path / "cfg.json"
        out = tmp_path / "out.json"
        cfg.write_text(_json.dumps(config), encoding="utf-8")
        monkeypatch.setattr(_sys, "argv", ["aiact", "--config", str(cfg), "--output", str(out)])
        cli.main()
        return _json.loads(out.read_text(encoding="utf-8"))

    prohibited = run_cli({"domain": "worker_management", "prohibited_practice": "workplace_emotion_recognition"})
    assert prohibited["normalized_tier"] == "prohibited"

    derogation = run_cli({"domain": "recruitment_and_hr", "annex_iii_derogation_art6_3": True, "generative_ai": True})
    assert derogation["normalized_tier"] == "limited_transparency"
    assert derogation["art6_3_exception_applied"] is True

    fria = run_cli(
        {
            "domain": "creditworthiness_scoring",
            "autonomous_decision_making": True,
            "public_authority_or_credit_deployer": True,
        }
    )
    assert fria["normalized_tier"] == "high_risk"
    assert fria["fria_required"] is True
    assert "Article 27" in fria["mandatory_articles"]
