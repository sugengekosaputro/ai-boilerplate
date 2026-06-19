# Prompt: 05 — Review / QA

## Lifecycle stage

Review/QA. Owned by the **Reviewer/QA** (see [`../agents.md#reviewerqa`](../agents.md#reviewerqa)).

## Inputs

- `BE` and `FE` IDs from [`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md).
- `AC` IDs from [`../../docs/05-user-stories.md`](../../docs/05-user-stories.md).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md) | `QA` |

## Instructions

- Read the `BE`/`FE` tasks and the `AC` they must satisfy.
- Use the [`code-review`](../skills/code-review/SKILL.md) skill to review the implementation against [`../evals/code-review-rubric.md`](../evals/code-review-rubric.md) and [`../rules/engineering-principles.md`](../rules/engineering-principles.md).
- Design `QA-NNN` test cases in [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md), each linked upstream to the `AC` plus the `BE`/`FE` it exercises; classify each by type (unit/integration/e2e/property).
- Build the coverage map so every `AC` reaches at least one `QA` — this closes the traceability path that [`../../scripts/validate-traceability.sh`](../../scripts/validate-traceability.sh) checks (`BR` → `QA`).
- Use the blank Template section only; keep the Case Study Example intact.
- Record the Traceable_IDs of every artifact you create or update, and add the links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- Hand the `QA` IDs off to the Release stage (`06-release.md`).
