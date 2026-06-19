# Skill: code-review

## Purpose

Verify the implemented backend and frontend against the acceptance criteria and
engineering rules, then capture the verification as a test plan. This skill
performs the repeatable task of turning implementation into traceable test
cases.

## Inputs

- [`../../../docs/10-implementation-plan.md`](../../../docs/10-implementation-plan.md) — the source of `BE` and `FE` IDs.
- [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) — the `AC` IDs each test must cover.
- [`../../evals/code-review-rubric.md`](../../evals/code-review-rubric.md) — the review criteria.

## Outputs

- [`../../../docs/11-test-plan.md`](../../../docs/11-test-plan.md) — test cases, each carrying a `QA-NNN` ID, with a coverage map from each `AC` to at least one `QA`.

## Traceable IDs

- Consumes: `[BE, FE]`
- Produces: `[QA]`

## Lifecycle stage

Review/QA. The produced `QA` artifacts belong to the Review/QA stage and are
owned by the Reviewer/QA.

## Linked Prompt

[`../../prompts/05-review.md`](../../prompts/05-review.md)

## Linked Eval

[`../../evals/code-review-rubric.md`](../../evals/code-review-rubric.md)

## Procedure

1. Read the `BE`/`FE` tasks in [`../../../docs/10-implementation-plan.md`](../../../docs/10-implementation-plan.md) and the `AC` in [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md).
2. Review the implementation against [`../../evals/code-review-rubric.md`](../../evals/code-review-rubric.md) and [`../../rules/engineering-principles.md`](../../rules/engineering-principles.md); record findings.
3. For each `AC`, design at least one test case, assigning a `QA-NNN` ID and linking it upstream to the `AC` plus the `BE`/`FE` it exercises.
4. Classify each `QA` by type (unit, integration, e2e, property).
5. Build the coverage map ensuring every `AC` reaches at least one `QA` (no gaps).
6. Write the result into [`../../../docs/11-test-plan.md`](../../../docs/11-test-plan.md) using its blank Template section.
7. Record every created or updated `QA` ID with its upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
