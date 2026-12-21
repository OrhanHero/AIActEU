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
    compare_benchmark_reports,
    load_benchmark_dataset,
    render_comparison_markdown,
    render_markdown_report,
)


def _as_bool(value: object) -> bool:
    if isinstance(value, str):
        return value.strip().lower() in {"1", "true", "yes", "y", "ja"}
    return bool(value)


def profile_from_config(config_data: dict) -> ModelProfile:
    """Build a ModelProfile from a config dict, honouring every supported classification field."""
    prohibited = config_data.get("prohibited_practice")
    return ModelProfile(
        domain=str(config_data.get("domain", "general")),
        autonomous_decision_making=_as_bool(config_data.get("autonomous_decision_making", False)),
        biometric_identification=_as_bool(config_data.get("biometric_identification", False)),
        prohibited_practice=str(prohibited) if prohibited else None,
        generative_ai=_as_bool(config_data.get("generative_ai", False)),
        public_authority_or_credit_deployer=_as_bool(config_data.get("public_authority_or_credit_deployer", False)),
        annex_iii_derogation_art6_3=_as_bool(config_data.get("annex_iii_derogation_art6_3", False)),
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
        choices=["baseline", "openai", "openai_compatible"],
        default="baseline",
        help=(
            "Evaluation adapter: deterministic baseline, live OpenAI API (requires OPENAI_API_KEY) or any "
            "OpenAI-compatible endpoint such as Ollama, LM Studio or vLLM (optional LLM_API_KEY)"
        ),
    )
    parser.add_argument(
        "--base-url",
        default=None,
        help=(
            "Base URL of the chat-completions API (default: https://api.openai.com/v1 for openai, "
            "http://localhost:11434/v1 for openai_compatible)"
        ),
    )
    parser.add_argument("--timeout", type=int, default=60, help="HTTP timeout per model call in seconds")
    parser.add_argument(
        "--max-retries", type=int, default=2, help="Retries with exponential backoff on HTTP 429/5xx errors"
    )
    parser.add_argument(
        "--compare",
        nargs="+",
        metavar="REPORT_JSON",
        help="Compare two or more benchmark JSON reports (summary table + pairwise McNemar tests)",
    )
    parser.add_argument(
        "--strategy",
        choices=list(PROMPTING_STRATEGIES.keys()),
        default="schema_constrained",
        help="Prompting strategy used with live adapters (openai / openai_compatible)",
    )
    parser.add_argument(
        "--model",
        default="gpt-4o-mini",
        help="Model identifier used with live adapters (e.g. gpt-4o-mini or qwen2.5:14b)",
    )
    parser.add_argument(
        "--markdown-out",
        help="Optional path to write a Markdown report when using --run-benchmark or --compare",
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

    if args.compare:
        if len(args.compare) < 2:
            parser.error("--compare requires at least two report files")
        loaded = []
        for report_path in args.compare:
            with Path(report_path).open("r", encoding="utf-8") as handle:
                loaded.append(json.load(handle))
        report = compare_benchmark_reports(loaded)
        if args.markdown_out:
            md_path = Path(args.markdown_out)
            md_path.parent.mkdir(parents=True, exist_ok=True)
            md_path.write_text(render_comparison_markdown(report), encoding="utf-8")

    elif args.generate_sbom:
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
            base_url=args.base_url,
            timeout=args.timeout,
            max_retries=args.max_retries,
        )
        report = runner.run(dataset)
        if args.markdown_out:
            md_path = Path(args.markdown_out)
            md_path.parent.mkdir(parents=True, exist_ok=True)
            md_path.write_text(render_markdown_report(report), encoding="utf-8")

    else:
        res = RiskClassifier().evaluate(profile_from_config(config_data))
        report = {
            "framework": "Regulation (EU) 2024/1689",
            "risk_tier": res.risk_tier,
            "normalized_tier": res.normalized_tier,
            "mandatory_articles": res.mandatory_articles,
            "fria_required": res.fria_required,
            "art6_3_exception_applied": res.art6_3_exception_applied,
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
