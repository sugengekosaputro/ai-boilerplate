# Infra Scaffold — `ci`

This directory is a **placeholder scaffold**. The Boilerplate ships it empty so a
Consumer has a clear home for continuous-integration pipeline definitions.

## Purpose

Holds the CI pipeline configuration: the automated checks that run on every
change to keep the project releasable.

## What a Consumer places here

- CI workflow definitions (e.g. GitHub Actions, GitLab CI, or similar) that build
  the applications and run the test suites.
- Pipeline steps that invoke the validation scripts in
  [`../../scripts/`](../../scripts/) — `validate-traceability.sh`,
  `run-all-tests.sh`, and `production-check.sh` — so traceability and readiness
  are enforced automatically.

## Rules to follow

- Production standards: [`../../.ai/rules/production-rules.md`](../../.ai/rules/production-rules.md)
- Tool-agnostic principles: [`../../.ai/rules/engineering-principles.md`](../../.ai/rules/engineering-principles.md)

No pipeline source files are included by the Boilerplate itself — this is
placeholder scope only.
