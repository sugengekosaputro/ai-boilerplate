# Skill: feature-implementation

## Purpose

Plan and build the backend and frontend for a feature against the API contract,
database design, and user stories. This skill performs the repeatable task of
turning a design into traceable implementation tasks and working code.

## Inputs

- [`../../../docs/08-api-contract.md`](../../../docs/08-api-contract.md) — the source of `API` IDs.
- [`../../../docs/09-db-design.md`](../../../docs/09-db-design.md) — the source of `DB` IDs.
- [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) — the source of `US` IDs.
- [`../../rules/springboot-rules.md`](../../rules/springboot-rules.md) and [`../../rules/angular-rules.md`](../../rules/angular-rules.md) — stack constraints.

## Outputs

- [`../../../docs/10-implementation-plan.md`](../../../docs/10-implementation-plan.md) — backend tasks (`BE-NNN`) and frontend tasks (`FE-NNN`).

## Traceable IDs

- Consumes: `[API, DB, US]`
- Produces: `[BE, FE]`

## Lifecycle stage

Implementation. The produced `BE` and `FE` artifacts belong to the
Implementation stage and are owned by the Implementer.

## Linked Prompt

[`../../prompts/04-implementation.md`](../../prompts/04-implementation.md)

## Linked Eval

[`../../evals/code-review-rubric.md`](../../evals/code-review-rubric.md)

## Procedure

1. Read the `API`, `DB`, and `US` inputs; flag any gaps or contradictions back to the Architect (the Implementer reviews these artifacts but does not own them).
2. Derive backend tasks, assigning a `BE-NNN` ID to each and linking it upstream to the `API`/`DB`/`US` it implements.
3. Derive frontend tasks, assigning an `FE-NNN` ID to each and linking it upstream to the `API`/`US` it implements.
4. Record the tasks and their sequencing in [`../../../docs/10-implementation-plan.md`](../../../docs/10-implementation-plan.md) using its blank Template section.
5. Implement the tasks following [`../../rules/springboot-rules.md`](../../rules/springboot-rules.md), [`../../rules/angular-rules.md`](../../rules/angular-rules.md), and [`../../rules/engineering-principles.md`](../../rules/engineering-principles.md).
6. Self-review the change against [`../../evals/code-review-rubric.md`](../../evals/code-review-rubric.md) before hand-off.
7. Record every created or updated `BE` and `FE` ID with its upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
