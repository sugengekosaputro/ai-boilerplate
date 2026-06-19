# Prompt: 01 — Discovery

## Lifecycle stage

Discovery. Owned by the **Business Analyst** (see [`../agents.md#business-analyst`](../agents.md#business-analyst)).

## Inputs

- A raw project idea or problem statement.
- Stakeholder input, constraints, and goals.
- [`../../docs/00-project-brief.md`](../../docs/00-project-brief.md) (if already started).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/00-project-brief.md`](../../docs/00-project-brief.md) | (context, no owned IDs) |
| [`../../docs/01-business-analysis.md`](../../docs/01-business-analysis.md) | `BR` |

## Instructions

- Read [`../../docs/00-project-brief.md`](../../docs/00-project-brief.md) and any stakeholder notes.
- Elicit and clarify the underlying business needs; resolve ambiguity before writing.
- Capture each distinct business need as a Business Requirement with a `BR-NNN` Traceable_ID in [`../../docs/01-business-analysis.md`](../../docs/01-business-analysis.md), using the blank Template section (leave the Case Study Example intact).
- Phrase each `BR` so it is clear, singular, and testable.
- Apply [`../evals/requirement-quality-rubric.md`](../evals/requirement-quality-rubric.md) to self-check quality before hand-off.
- Record the Traceable_IDs of every artifact you create or update, and add the links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml) (`BR` entries start as roots with empty `upstream`).
- Hand the resulting set of `BR` IDs off to the Product Manager (`02-prd.md`).
