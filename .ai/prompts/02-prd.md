# Prompt: 02 — Product Definition (PRD, MVP, User Stories, NFRs)

## Lifecycle stage

Product Definition. Owned by the **Product Manager** (see [`../agents.md#product-manager`](../agents.md#product-manager)).

## Inputs

- `BR` IDs from [`../../docs/01-business-analysis.md`](../../docs/01-business-analysis.md).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/02-prd.md`](../../docs/02-prd.md) | `PRD` |
| [`../../docs/03-mvp-scope.md`](../../docs/03-mvp-scope.md) | (scope, references `PRD`) |
| [`../../docs/05-user-stories.md`](../../docs/05-user-stories.md) | `US`, `AC` |
| [`../../docs/06-nfr.md`](../../docs/06-nfr.md) | `NFR` |

## Instructions

- Read every `BR` in [`../../docs/01-business-analysis.md`](../../docs/01-business-analysis.md).
- Use the [`prd-generator`](../skills/prd-generator/SKILL.md) skill to produce `PRD-NNN` requirements in [`../../docs/02-prd.md`](../../docs/02-prd.md), each linked upstream to its `BR`.
- Use the [`mvp-breakdown`](../skills/mvp-breakdown/SKILL.md) skill to produce `US-NNN` user stories with `AC-NNN` acceptance criteria in EARS form in [`../../docs/05-user-stories.md`](../../docs/05-user-stories.md).
- Define measurable `NFR-NNN` non-functional requirements in [`../../docs/06-nfr.md`](../../docs/06-nfr.md), linked upstream to their `PRD`.
- Use the blank Template sections only; keep each Case Study Example intact.
- Apply [`../evals/requirement-quality-rubric.md`](../evals/requirement-quality-rubric.md), checking EARS compliance and testability.
- Record the Traceable_IDs of every artifact you create or update, and add the upstream/downstream links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- Hand the `US`, `AC`, and `NFR` IDs off to the Architect (`03-technical-design.md`).
