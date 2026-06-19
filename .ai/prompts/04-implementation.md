# Prompt: 04 — Implementation

## Lifecycle stage

Implementation. Owned by the **Implementer** (see [`../agents.md#implementer`](../agents.md#implementer)).

## Inputs

- `API` IDs from [`../../docs/08-api-contract.md`](../../docs/08-api-contract.md).
- `DB` IDs from [`../../docs/09-db-design.md`](../../docs/09-db-design.md).
- `US` IDs from [`../../docs/05-user-stories.md`](../../docs/05-user-stories.md).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md) | `BE`, `FE` |
| Backend code under [`../../backend/`](../../backend/) | implements `BE` |
| Frontend code under [`../../frontend/`](../../frontend/) | implements `FE` |

## Instructions

- Read the `API`, `DB`, and `US` inputs; flag any gaps back to the Architect (you review these artifacts, you do not own them).
- Use the [`feature-implementation`](../skills/feature-implementation/SKILL.md) skill to derive `BE-NNN` backend tasks and `FE-NNN` frontend tasks in [`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md), each linked upstream to the `API`/`DB`/`US` it implements.
- Build the tasks following [`../rules/springboot-rules.md`](../rules/springboot-rules.md), [`../rules/angular-rules.md`](../rules/angular-rules.md), [`../rules/postgresql-rules.md`](../rules/postgresql-rules.md), and [`../rules/engineering-principles.md`](../rules/engineering-principles.md).
- Use the blank Template section only; keep the Case Study Example intact.
- Apply [`../evals/code-review-rubric.md`](../evals/code-review-rubric.md) to self-review before hand-off.
- Record the Traceable_IDs of every artifact you create or update, and add the links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- Hand the `BE` and `FE` IDs off to the Reviewer/QA (`05-review.md`).
