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
