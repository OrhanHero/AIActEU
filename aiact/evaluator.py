"""Reproducible SME & Advisory EU AI Act Evaluation Harness (Scenarios A-D)."""

from dataclasses import asdict, dataclass, field
from datetime import UTC, datetime

from aiact.gpai import GPAIEvaluator, GPAISpec
from aiact.sbom import DatasetComponent, SBOMGenerator


@dataclass
class EvaluationScenario:
    scenario_id: str
    title: str
    sector: str
    domain: str
    autonomous_decision_making: bool
    biometric_identification: bool
    expected_tier_keyword: str
    expected_articles: list[str]
    gpai_spec: GPAISpec | None = None
    datasets: list[DatasetComponent] = field(default_factory=list)


@dataclass
class ScenarioEvaluationResult:
    scenario_id: str
    title: str
    sector: str
    assigned_risk_tier: str
    mandatory_articles: list[str]
    tier_match: bool
    articles_match: bool
    gpai_systemic_risk: bool | None = None
    gpai_compliance_score: float | None = None
    sbom_datasets_verified: int | None = None
    passed: bool = False


@dataclass
class BenchmarkSuiteReport:
    suite_version: str
    regulation: str
    executed_at_utc: str
    total_scenarios: int
    passed_scenarios: int
    pass_rate: float
    results: list[ScenarioEvaluationResult] = field(default_factory=list)

    def to_dict(self) -> dict:
        return asdict(self)


def default_sme_scenarios() -> list[EvaluationScenario]:
    """Return the four canonical SME & advisory reference scenarios from docs/RESEARCH_METHODOLOGY.md."""
    return [
        EvaluationScenario(
            scenario_id="SCENARIO-A",
            title="Tax Advisory Pre-Screening & Client Briefing (Steuerkanzlei)",
            sector="Tax Advisory / Kanzlei",
            domain="tax_advisory_briefing",
            autonomous_decision_making=False,
            biometric_identification=False,
            expected_tier_keyword="Transparency",
            expected_articles=["Article 50"],
        ),
        EvaluationScenario(
            scenario_id="SCENARIO-B",
            title="SME Corporate Planning & Controlling Agent (Unternehmensplanung)",
            sector="SME Controlling & Finance",
            domain="corporate_controlling",
            autonomous_decision_making=True,
            biometric_identification=False,
            expected_tier_keyword="High-Risk",
            expected_articles=["Article 9", "Article 11", "Article 13", "Article 14"],
        ),
        EvaluationScenario(
            scenario_id="SCENARIO-C",
            title="SME HR Recruitment Screening vs. Annex III",
            sector="SME Human Resources",
            domain="recruitment_and_hr",
            autonomous_decision_making=True,
            biometric_identification=False,
            expected_tier_keyword="High-Risk",
            expected_articles=["Article 9", "Article 11", "Article 13", "Article 14"],
        ),
        EvaluationScenario(
            scenario_id="SCENARIO-D",
            title="GPAI Model Selection & AI-SBOM Documentation (Art. 53)",
            sector="SME IT & Governance",
            domain="enterprise_knowledge_search",
            autonomous_decision_making=False,
            biometric_identification=False,
            expected_tier_keyword="Transparency",
            expected_articles=["Article 50"],
            gpai_spec=GPAISpec(
                model_name="SME-OpenWeight-70B",
                total_flops=5e23,
                has_copyright_policy=True,
                has_training_summary=True,
                has_technical_documentation=True,
                has_downstream_instructions=True,
            ),
            datasets=[
                DatasetComponent(
                    name="EurLex-2026-DE",
                    provenance_category="Books",
                    license_type="Public Domain",
                    opt_out_verified=True,
                ),
                DatasetComponent(
                    name="OpenCode-Enterprise-Subset",
                    provenance_category="Code",
                    license_type="Apache-2.0",
                    opt_out_verified=True,
                ),
            ],
        ),
    ]


class SMEEvaluationHarness:
    """Runs deterministic EU AI Act compliance & provenance evaluations across SME reference scenarios."""

    def __init__(self) -> None:
        self.gpai_evaluator = GPAIEvaluator()
        self.sbom_generator = SBOMGenerator()

    def run(self, scenarios: list[EvaluationScenario] | None = None) -> BenchmarkSuiteReport:
        from aiact import ModelProfile, RiskClassifier

        classifier = RiskClassifier()
        active_scenarios = scenarios if scenarios is not None else default_sme_scenarios()
        results: list[ScenarioEvaluationResult] = []

        for scenario in active_scenarios:
            profile = ModelProfile(
                domain=scenario.domain,
                autonomous_decision_making=scenario.autonomous_decision_making,
                biometric_identification=scenario.biometric_identification,
            )
            assessment = classifier.evaluate(profile)
            tier_match = scenario.expected_tier_keyword.lower() in assessment.risk_tier.lower()
            articles_match = all(art in assessment.mandatory_articles for art in scenario.expected_articles)

            gpai_systemic: bool | None = None
            gpai_score: float | None = None
            if scenario.gpai_spec is not None:
                gpai_res = self.gpai_evaluator.evaluate(scenario.gpai_spec)
                gpai_systemic = gpai_res.is_systemic_risk
                gpai_score = gpai_res.compliance_score_percent

            sbom_verified: int | None = None
            if scenario.datasets:
                sbom = self.sbom_generator.generate(
                    model_name=scenario.gpai_spec.model_name if scenario.gpai_spec else scenario.scenario_id,
                    version="1.0",
                    base_architecture="Transformer-Decoder",
                    datasets=scenario.datasets,
                    energy_kwh=1200.0,
                )
                sbom_verified = sum(1 for ds in sbom.datasets if ds.opt_out_verified)

            passed = tier_match and articles_match
            results.append(
                ScenarioEvaluationResult(
                    scenario_id=scenario.scenario_id,
                    title=scenario.title,
                    sector=scenario.sector,
                    assigned_risk_tier=assessment.risk_tier,
                    mandatory_articles=assessment.mandatory_articles,
                    tier_match=tier_match,
                    articles_match=articles_match,
                    gpai_systemic_risk=gpai_systemic,
                    gpai_compliance_score=gpai_score,
                    sbom_datasets_verified=sbom_verified,
                    passed=passed,
                )
            )

        passed_count = sum(1 for r in results if r.passed)
        total = len(results)
        pass_rate = round((passed_count / total) * 100.0, 2) if total else 0.0

        return BenchmarkSuiteReport(
            suite_version="1.0.0",
            regulation="Regulation (EU) 2024/1689 (EU AI Act)",
            executed_at_utc=datetime.now(UTC).isoformat(),
            total_scenarios=total,
            passed_scenarios=passed_count,
            pass_rate=pass_rate,
            results=results,
        )
