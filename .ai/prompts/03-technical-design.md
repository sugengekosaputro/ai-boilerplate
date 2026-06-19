# Prompt: 03 — Technical Design (Architecture, API, DB, ADRs)

## Lifecycle stage

Design. Owned by the **Architect** (see [`../agents.md#architect`](../agents.md#architect)).

## Inputs

- `US` and `AC` IDs from [`../../docs/05-user-stories.md`](../../docs/05-user-stories.md).
- `NFR` IDs from [`../../docs/06-nfr.md`](../../docs/06-nfr.md).

## Output artifacts

| Artifact | Traceable_ID types |
|----------|--------------------|
| [`../../docs/04-domain-model.md`](../../docs/04-domain-model.md) | (model, references `US`) |
| [`../../docs/07-architecture.md`](../../docs/07-architecture.md) | references `ADR`, `API`, `DB` |
| [`../../docs/08-api-contract.md`](../../docs/08-api-contract.md) | `API` |
| [`../../docs/09-db-design.md`](../../docs/09-db-design.md) | `DB` |
| [`../../docs/adr/`](../../docs/adr/) | `ADR` |

## Instructions

- Read the `US`/`AC` and `NFR` inputs.
- Use the [`technical-design`](../skills/technical-design/SKILL.md) skill to produce architecture, the `API-NNN` contract, and `ADR-NNN` decision records (copy [`../../docs/adr/ADR-000-template.md`](../../docs/adr/ADR-000-template.md) to create each ADR).
- Use the [`db-review`](../skills/db-review/SKILL.md) skill to produce the `DB-NNN` database design.
- Link every `ADR`, `API`, and `DB` upstream to the `NFR`/`US`/`API` that drives it; confirm every `NFR` is addressed.
- Use the blank Template sections only; keep each Case Study Example intact.
- Apply [`../evals/technical-design-rubric.md`](../evals/technical-design-rubric.md) to self-check before hand-off.
- Record the Traceable_IDs of every artifact you create or update, and add the links to [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- Hand the `API`, `DB`, and `US` IDs off to the Implementer (`04-implementation.md`).
