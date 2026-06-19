# Skill: mvp-breakdown

## Purpose

Break a Product Requirements Document (`PRD`) into a thin, shippable MVP
expressed as user stories with testable acceptance criteria. This skill performs
the repeatable task of slicing product scope into `US` and `AC` that drive
design and testing.

## Inputs

- [`../../../docs/02-prd.md`](../../../docs/02-prd.md) — the source of `PRD` IDs.
- [`../../../docs/03-mvp-scope.md`](../../../docs/03-mvp-scope.md) — MVP boundary for prioritization.

## Outputs

- [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) — user stories (`US-NNN`) each with acceptance criteria (`AC-NNN`) written in EARS form.

## Traceable IDs

- Consumes: `[PRD]`
- Produces: `[US, AC]`

## Lifecycle stage

Product Definition. The produced `US` and `AC` artifacts belong to the Product
Definition stage and are owned by the Product Manager.

## Linked Prompt

[`../../prompts/02-prd.md`](../../prompts/02-prd.md)

## Linked Eval

[`../../evals/requirement-quality-rubric.md`](../../evals/requirement-quality-rubric.md)

## Procedure

1. Read every `PRD` entry in [`../../../docs/02-prd.md`](../../../docs/02-prd.md).
2. Prioritize requirements against the MVP boundary in [`../../../docs/03-mvp-scope.md`](../../../docs/03-mvp-scope.md); defer anything outside the thinnest valuable slice.
3. For each in-scope `PRD`, write one or more user stories in "As a … I want … so that …" form, assigning a `US-NNN` ID and linking it upstream to its `PRD`.
4. For each `US`, write acceptance criteria in EARS form (`WHEN/IF/WHERE … THE system SHALL …`), assigning each an `AC-NNN` ID linked to its `US`.
5. Verify every `AC` is testable so it can later map to at least one `QA`.
6. Write the result into [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) using its blank Template section (keep the Case Study Example untouched).
7. Score the draft against [`../../evals/requirement-quality-rubric.md`](../../evals/requirement-quality-rubric.md), checking EARS compliance and testability, and revise.
8. Record every created or updated `US` and `AC` ID with their upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
