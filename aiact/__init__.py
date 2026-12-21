"""AIActEU - EU AI Act (Regulation EU 2024/1689) Developer Toolkit & Research Framework."""

from dataclasses import dataclass, field

from aiact.benchmark import (
    EU_AI_ACT_STATUTORY_CHUNKS,
    PROMPTING_STRATEGIES,
    BenchmarkRunner,
    build_prompt,
    build_verifier_prompt,
    compare_benchmark_reports,
    compute_classification_metrics,
    load_benchmark_dataset,
    render_comparison_markdown,
    render_markdown_report,
    retrieve_statutory_chunks,
)
from aiact.evaluator import (
    BenchmarkSuiteReport,
    EvaluationScenario,
    ScenarioEvaluationResult,
    SMEEvaluationHarness,
    default_sme_scenarios,
)
from aiact.gpai import GPAIAuditResult, GPAIEvaluator, GPAISpec
from aiact.sbom import DatasetComponent, ModelSBOM, SBOMGenerator


@dataclass
class ModelProfile:
    domain: str
    autonomous_decision_making: bool = False
    biometric_identification: bool = False
    prohibited_practice: str | None = None
    generative_ai: bool = False
    public_authority_or_credit_deployer: bool = False
    annex_iii_derogation_art6_3: bool = False


@dataclass
class AssessmentResult:
    risk_tier: str
    mandatory_articles: list[str] = field(default_factory=list)
    normalized_tier: str = "minimal"
    fria_required: bool = False
    art6_3_exception_applied: bool = False


PROHIBITED_PRACTICES = frozenset(
    {
        "workplace_emotion_recognition",
        "social_scoring",
        "subliminal_manipulation",
        "untargeted_facial_scraping",
        "biometric_categorization_sensitive",
    }
)

HIGH_RISK_DOMAINS = frozenset(
    {
        "recruitment_and_hr",
        "worker_management",
        "biometrics",
        "critical_infrastructure",
        "law_enforcement",
        "education_and_vocational_training",
        "creditworthiness_scoring",
        "insurance_risk_pricing",
        "essential_public_services",
        "tax_risk_audit_scoring",
    }
)

FRIA_TRIGGER_DOMAINS = frozenset(
    {
        "creditworthiness_scoring",
        "insurance_risk_pricing",
        "essential_public_services",
    }
)


class RiskClassifier:
    """Evaluates AI systems against EU AI Act (Regulation EU 2024/1689) risk categories."""

    def evaluate(self, profile: ModelProfile) -> AssessmentResult:
        if profile.biometric_identification or profile.prohibited_practice in PROHIBITED_PRACTICES:
            return AssessmentResult(
                risk_tier="Prohibited / High-Risk (Annex III, Title II)",
                mandatory_articles=["Article 5", "Article 9", "Article 10", "Article 14"],
                normalized_tier="prohibited",
                fria_required=False,
            )

        if profile.domain in HIGH_RISK_DOMAINS and not profile.autonomous_decision_making:
            if profile.annex_iii_derogation_art6_3:
                if profile.generative_ai:
                    return AssessmentResult(
                        risk_tier="Limited Risk / Art. 6(3) Exception (Title III/IV)",
                        mandatory_articles=["Article 6(3)", "Article 6(4)", "Article 49(2)", "Article 50"],
                        normalized_tier="limited_transparency",
                        fria_required=False,
                        art6_3_exception_applied=True,
                    )
                return AssessmentResult(
                    risk_tier="Minimal / Art. 6(3) Exception (Title III)",
                    mandatory_articles=["Article 6(3)", "Article 6(4)", "Article 49(2)"],
                    normalized_tier="minimal",
                    fria_required=False,
                    art6_3_exception_applied=True,
                )

        if profile.domain in HIGH_RISK_DOMAINS or profile.autonomous_decision_making:
            articles = [
                "Article 9",
                "Article 10",
                "Article 11",
                "Article 12",
                "Article 13",
                "Article 14",
                "Article 15",
            ]
            fria_required = profile.public_authority_or_credit_deployer or profile.domain in FRIA_TRIGGER_DOMAINS
            if fria_required:
                articles.append("Article 27")
            if profile.generative_ai:
                articles.append("Article 50")
            return AssessmentResult(
                risk_tier="High-Risk (Annex III)",
                mandatory_articles=articles,
                normalized_tier="high_risk",
                fria_required=fria_required,
            )

        if profile.generative_ai:
            return AssessmentResult(
                risk_tier="Limited Risk / Transparency (Title IV)",
                mandatory_articles=["Article 50"],
                normalized_tier="limited_transparency",
                fria_required=False,
            )

        return AssessmentResult(
            risk_tier="Minimal / Transparency Only (Title IV)",
            mandatory_articles=["Article 50"],
            normalized_tier="minimal",
            fria_required=False,
        )


__all__ = [
    "AssessmentResult",
    "BenchmarkRunner",
    "BenchmarkSuiteReport",
    "DatasetComponent",
    "EU_AI_ACT_STATUTORY_CHUNKS",
    "EvaluationScenario",
    "GPAIAuditResult",
    "GPAIEvaluator",
    "GPAISpec",
    "ModelProfile",
    "ModelSBOM",
    "PROMPTING_STRATEGIES",
    "RiskClassifier",
    "SBOMGenerator",
    "ScenarioEvaluationResult",
    "SMEEvaluationHarness",
    "build_prompt",
    "build_verifier_prompt",
    "compare_benchmark_reports",
    "compute_classification_metrics",
    "default_sme_scenarios",
    "load_benchmark_dataset",
    "render_comparison_markdown",
    "render_markdown_report",
    "retrieve_statutory_chunks",
]
