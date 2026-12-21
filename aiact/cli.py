"""AIActEU Command-Line Interface."""

import argparse
import json
from pathlib import Path

from aiact import (
    PROMPTING_STRATEGIES,
    BenchmarkRunner,
    DatasetComponent,
    GPAIEvaluator,
    GPAISpec,
    ModelProfile,
    RiskClassifier,
    SBOMGenerator,
    SMEEvaluationHarness,
    load_benchmark_dataset,
    render_markdown_report,
)


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate system configuration against EU AI Act")
    parser.add_argument("--config", help="Path to sample model config JSON")
    parser.add_argument("--output", help="Path to output JSON report")
    parser.add_argument(
        "--generate-sbom", action="store_true", help="Generate EU AI Act compliant AI-SBOM"
    )
    parser.add_argument(
        "--evaluate-gpai", action="store_true", help="Evaluate General-Purpose AI model obligations"
    )
    parser.add_argument(
        "--run-sme-eval",
        action="store_true",
        help="Run reproducible SME & advisory EU AI Act evaluation suite (Scenarios A-D)",
    )
    parser.add_argument(
        "--run-benchmark",
        action="store_true",
        help="Run statistical 32-case SME compliance benchmark (Precision/Recall/Macro-F1 & Confusion Matrix)",
    )
    parser.add_argument(
        "--unstructured",
        action="store_true",
        help="Omit structured profile booleans from prompts (prose-only LLM evaluation)",
    )
    parser.add_argument(
        "--dataset",
        default="benchmarks/sme_compliance_eval_v1.json",
        help="Path to benchmark dataset JSON",
    )
    parser.add_argument(
        "--adapter",
        choices=["baseline", "openai"],
        default="baseline",
        help="Evaluation adapter: deterministic baseline or live OpenAI API (requires OPENAI_API_KEY)",
    )
    parser.add_argument(
        "--strategy",
        choices=list(PROMPTING_STRATEGIES.keys()),
        default="schema_constrained",
        help="Prompting strategy used with --adapter openai",
    )
    parser.add_argument(
        "--model",
        default="gpt-4o-mini",
        help="Model identifier used with --adapter openai",
    )
    parser.add_argument(
        "--markdown-out",
        help="Optional path to write a Markdown evaluation report when using --run-benchmark",
    )
    args = parser.parse_args()

    config_data = {}
    if args.config:
        config_path = Path(args.config)
        if config_path.is_file():
            try:
                with config_path.open("r", encoding="utf-8") as f:
                    config_data = json.load(f)
            except (json.JSONDecodeError, OSError):
                config_data = {}

    if args.generate_sbom:
        model_name = config_data.get("name", "Custom-AI-Model")
        datasets_raw = config_data.get("datasets", [])
        datasets = [
            DatasetComponent(
                name=d.get("name", "Generic-Dataset"),
                provenance_category=d.get("category", "Web"),
                license_type=d.get("license", "Open"),
                opt_out_verified=d.get("opt_out_verified", True),
            )
            for d in datasets_raw
        ]
        sbom = SBOMGenerator().generate(
            model_name=model_name,
            version=config_data.get("version", "1.0"),
            base_architecture=config_data.get("architecture", "Transformer"),
            datasets=datasets,
            energy_kwh=float(config_data.get("energy_kwh", 0.0)),
        )
        report = sbom.to_dict()

    elif args.evaluate_gpai:
        spec = GPAISpec(
            model_name=config_data.get("name", "GPAI-Model"),
            total_flops=float(config_data.get("total_flops", 0.0)),
            has_copyright_policy=bool(config_data.get("has_copyright_policy", False)),
            has_training_summary=bool(config_data.get("has_training_summary", False)),
            has_technical_documentation=bool(config_data.get("has_technical_documentation", False)),
            has_downstream_instructions=bool(config_data.get("has_downstream_instructions", False)),
        )
        res_gpai = GPAIEvaluator().evaluate(spec)
        report = {
            "framework": "Regulation (EU) 2024/1689 (GPAI / Article 53)",
            "model_name": res_gpai.model_name,
            "is_systemic_risk": res_gpai.is_systemic_risk,
            "compliance_score_percent": res_gpai.compliance_score_percent,
            "missing_obligations": res_gpai.missing_obligations,
            "applicable_articles": res_gpai.applicable_articles,
        }

    elif args.run_sme_eval:
        report = SMEEvaluationHarness().run().to_dict()

    elif args.run_benchmark:
        dataset = load_benchmark_dataset(args.dataset)
        model_label = "deterministic-rule-engine-v1" if args.adapter == "baseline" else args.model
        runner = BenchmarkRunner(
            adapter=args.adapter,
            strategy=args.strategy,
            model=model_label,
            unstructured=args.unstructured,
        )
        report = runner.run(dataset)
        if args.markdown_out:
            md_path = Path(args.markdown_out)
            md_path.parent.mkdir(parents=True, exist_ok=True)
            md_path.write_text(render_markdown_report(report), encoding="utf-8")

    else:
        domain = config_data.get("domain", "general")
        classifier = RiskClassifier()
        res = classifier.evaluate(ModelProfile(domain=domain))
        report = {
            "framework": "Regulation (EU) 2024/1689",
            "risk_tier": res.risk_tier,
            "normalized_tier": res.normalized_tier,
            "mandatory_articles": res.mandatory_articles,
            "fria_required": res.fria_required,
        }

    if args.output:
        out_path = Path(args.output)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with out_path.open("w", encoding="utf-8") as f:
            json.dump(report, f, indent=2, ensure_ascii=False)
    else:
        print(json.dumps(report, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
