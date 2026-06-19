# Skill: prd-generator

## Purpose

Turn the validated Business Requirements (`BR`) from Discovery into a structured
Product Requirements Document. This skill performs the repeatable task of
expanding business needs into scoped, measurable product requirements that the
rest of the lifecycle can build on.

## Inputs

- [`../../../docs/01-business-analysis.md`](../../../docs/01-business-analysis.md) — the source of `BR` IDs.
- Stakeholder goals, constraints, and success metrics gathered during Discovery.

## Outputs

- [`../../../docs/02-prd.md`](../../../docs/02-prd.md) — the Product Requirements Document, with each requirement carrying a `PRD-NNN` ID linked upstream to its `BR`.

## Traceable IDs

- Consumes: `[BR]`
- Produces: `[PRD]`

## Lifecycle stage

Product Definition. The produced `PRD` artifacts belong to the Product
Definition stage and are owned by the Product Manager.

## Linked Prompt

[`../../prompts/02-prd.md`](../../prompts/02-prd.md)

## Linked Eval

[`../../evals/requirement-quality-rubric.md`](../../evals/requirement-quality-rubric.md)

## Procedure

1. Read every `BR` entry in [`../../../docs/01-business-analysis.md`](../../../docs/01-business-analysis.md) and confirm each is clear and testable; flag any that are not back to the Business Analyst.
2. Group related `BR`s into coherent product themes (problem statements and goals).
3. For each theme, draft product requirements, assigning a fresh `PRD-NNN` ID to each.
4. Record the upstream `BR` link for every `PRD` so that no `PRD` is orphaned.
5. Define in-scope / out-of-scope boundaries and success metrics for the product scope.
6. Write the result into [`../../../docs/02-prd.md`](../../../docs/02-prd.md) using its blank Template section (keep the Case Study Example untouched).
7. Score the draft against [`../../evals/requirement-quality-rubric.md`](../../evals/requirement-quality-rubric.md) and revise until it meets the bar.
8. Record every created or updated `PRD` ID and its `BR` upstream link in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
