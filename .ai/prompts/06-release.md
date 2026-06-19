# Prompt: 06 — Release / Production Readiness

## Lifecycle stage

Release. Owned by the **Reviewer/QA** (see [`../agents.md#reviewerqa`](../agents.md#reviewerqa)).

## Inputs

- `QA` IDs from [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md).
- `NFR` IDs from [`../../docs/06-nfr.md`](../../docs/06-nfr.md).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md) | `OBS` |

## Instructions

- Read the `QA` results and the `NFR` targets that must be monitored in production.
- Use the [`production-readiness`](../skills/production-readiness/SKILL.md) skill to work through the readiness checklist derived from [`../rules/production-rules.md`](../rules/production-rules.md).
- Define `OBS-NNN` observability signals (metrics, logs, traces, alerts) in [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md), each linked upstream to the `NFR` it monitors and the `QA` that validates it — closing the loop back to the NFRs.
- Use the blank Template section only; keep the Case Study Example intact.
- Apply [`../evals/production-readiness-rubric.md`](../evals/production-readiness-rubric.md) to confirm readiness before release.
- Record the Traceable_IDs of every artifact you create or update, and add the links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- Run [`../../scripts/production-check.sh`](../../scripts/production-check.sh) and [`../../scripts/validate-traceability.sh`](../../scripts/validate-traceability.sh) and resolve any reported gaps before release.
