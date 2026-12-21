"""Unit tests for the reproducible SME & Advisory EU AI Act evaluation harness."""

from aiact.evaluator import SMEEvaluationHarness, default_sme_scenarios


def test_default_sme_scenarios_all_pass():
    harness = SMEEvaluationHarness()
    report = harness.run()

    assert report.total_scenarios == 4
    assert report.passed_scenarios == 4
    assert report.pass_rate == 100.0
    assert len(report.results) == 4


def test_scenario_d_includes_gpai_and_sbom_checks():
    harness = SMEEvaluationHarness()
    scenarios = default_sme_scenarios()
    report = harness.run(scenarios)

    scenario_d = next(r for r in report.results if r.scenario_id == "SCENARIO-D")
    assert scenario_d.passed is True
    assert scenario_d.gpai_systemic_risk is False
    assert scenario_d.gpai_compliance_score == 100.0
    assert scenario_d.sbom_datasets_verified == 2
