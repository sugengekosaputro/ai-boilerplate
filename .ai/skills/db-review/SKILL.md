# Skill: db-review

## Purpose

Translate the API contract and user stories into a sound database design:
entities, tables, columns, constraints, indexes, and migrations. This skill
performs the repeatable task of producing a persistence design that backs the
API and respects database conventions.

## Inputs

- [`../../../docs/08-api-contract.md`](../../../docs/08-api-contract.md) — the source of `API` IDs.
- [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) — the source of `US` IDs.
- [`../../rules/postgresql-rules.md`](../../rules/postgresql-rules.md) — database constraints to comply with.

## Outputs

- [`../../../docs/09-db-design.md`](../../../docs/09-db-design.md) — the database design, each table change carrying a `DB-NNN` ID.

## Traceable IDs

- Consumes: `[API, US]`
- Produces: `[DB]`

## Lifecycle stage

Design. The produced `DB` artifacts belong to the Design stage and are owned by
the Architect.

## Linked Prompt

[`../../prompts/03-technical-design.md`](../../prompts/03-technical-design.md)

## Linked Eval

[`../../evals/technical-design-rubric.md`](../../evals/technical-design-rubric.md)

## Procedure

1. Read the endpoints in [`../../../docs/08-api-contract.md`](../../../docs/08-api-contract.md) and the stories in [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) to derive the data the system must persist.
2. Model the entities and relationships (ER diagram) needed to serve every `API` and `US`.
3. For each table or migration, assign a `DB-NNN` ID and specify columns, types, constraints, and indexes, linking it upstream to the `API`/`US` it supports.
4. Review the design against [`../../rules/postgresql-rules.md`](../../rules/postgresql-rules.md) for naming, indexing, and integrity conventions.
5. Document migration notes and ordering.
6. Write the result into [`../../../docs/09-db-design.md`](../../../docs/09-db-design.md) using its blank Template section.
7. Score the design against [`../../evals/technical-design-rubric.md`](../../evals/technical-design-rubric.md) and revise.
8. Record every created or updated `DB` ID with its upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
