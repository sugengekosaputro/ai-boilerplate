# PostgreSQL Rules

Database conventions for **PostgreSQL**. These rules build on
[`engineering-principles.md`](engineering-principles.md) and are referenced by
[`springboot-rules.md`](springboot-rules.md) for all data-access concerns.

## Scope

- Governs schema design, migrations, queries, and data integrity for the
  PostgreSQL database.
- Owns `DB` Traceable IDs at the design stage.

## Lifecycle stages

- Primary: Design (schema and migrations).
- Secondary: Implementation (query usage), Review/QA (integrity checks).

## Constraints

- [ ] Every table has an explicit primary key; surrogate keys use `BIGINT`
  generated identity or `UUID`.
- [ ] Table and column names use `snake_case`; table names are plural nouns.
- [ ] All schema changes are applied through versioned, ordered migration files;
  no manual ad-hoc schema edits in any shared environment.
- [ ] Migrations are forward-only and idempotent to re-run safety; destructive
  migrations document a rollback plan.
- [ ] Foreign key columns declare a `REFERENCES` constraint with an explicit
  `ON DELETE` behavior.
- [ ] Columns that are queried for filtering or joining are backed by an index;
  every foreign key column is indexed.
- [ ] `NOT NULL` is the default for columns; nullability is allowed only when the
  domain genuinely permits absence.
- [ ] Monetary and exact-decimal values use `NUMERIC`/`DECIMAL`, never floating
  point types.
- [ ] Timestamps are stored as `TIMESTAMPTZ` in UTC.
- [ ] Multi-tenant tables carry a `tenant_id` column and enforce tenant scoping
  on every query (see [`../../docs/adr/ADR-002-multitenancy-strategy.md`](../../docs/adr/ADR-002-multitenancy-strategy.md)).
- [ ] No secrets or credentials are stored in plaintext; passwords are stored as
  salted hashes only.

## Swap this file for another database

If the Consumer chooses a different database, create a replacement rules file
(e.g. `mysql-rules.md`) in this directory with the same **Scope / Lifecycle
stages / Constraints** structure and verifiable constraints, update the
reference in [`springboot-rules.md`](springboot-rules.md), and remove this file
so exactly one database rules file remains the source of truth.
