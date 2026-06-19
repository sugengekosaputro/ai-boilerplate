# Skill: production-readiness

## Purpose

Confirm the feature is ready for release and define the observability signals
that monitor it in production. This skill performs the repeatable task of
turning verified work into a readiness checklist and traceable monitoring
signals that close the loop back to the NFRs.

## Inputs

- [`../../../docs/11-test-plan.md`](../../../docs/11-test-plan.md) — the source of `QA` IDs.
- [`../../../docs/06-nfr.md`](../../../docs/06-nfr.md) — the `NFR` IDs the signals must monitor.
- [`../../rules/production-rules.md`](../../rules/production-rules.md) — production standards to check against.

## Outputs

- [`../../../docs/12-production-readiness.md`](../../../docs/12-production-readiness.md) — readiness checklist and observability signals, each carrying an `OBS-NNN` ID.

## Traceable IDs

- Consumes: `[QA, NFR]`
- Produces: `[OBS]`

## Lifecycle stage

Release. The produced `OBS` artifacts belong to the Release stage and are owned
by the Reviewer/QA.

## Linked Prompt

[`../../prompts/06-release.md`](../../prompts/06-release.md)

## Linked Eval

[`../../evals/production-readiness-rubric.md`](../../evals/production-readiness-rubric.md)

## Procedure

1. Read the `QA` results in [`../../../docs/11-test-plan.md`](../../../docs/11-test-plan.md) and the `NFR` targets in [`../../../docs/06-nfr.md`](../../../docs/06-nfr.md).
2. Work through the readiness checklist derived from [`../../rules/production-rules.md`](../../rules/production-rules.md); record unmet items.
3. For each `NFR` that needs runtime verification, define an observability signal (metric, log, trace, or alert), assigning an `OBS-NNN` ID and linking it upstream to the `NFR` and the `QA` that validates it.
4. Write the checklist and signals into [`../../../docs/12-production-readiness.md`](../../../docs/12-production-readiness.md) using its blank Template section.
5. Score the result against [`../../evals/production-readiness-rubric.md`](../../evals/production-readiness-rubric.md) and revise.
6. Record every created or updated `OBS` ID with its upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
