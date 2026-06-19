# 09 — Database Design

## Purpose

Define the persistent data model: the tables, their columns and types, the
constraints and indexes, and the relationships between them. The database design
realizes the domain model and supports the API contract, and it is the reference
the backend implements its persistence layer against.

## Owned Traceable_ID types

- `DB` — Database Change. Each `DB-NNN` links upstream to a `US` and an `ADR`,
  and downstream to `BE` and `QA`.

## Referenced Traceable_ID types

- `US` — the user story the data supports.
- `ADR` — the decision shaping the schema (e.g. multitenancy).
- `API` — the contract the tables serve.
- `BE`, `QA` — referenced downstream as the schema is implemented and tested.

## Lifecycle stage

Design. Owned by the **Architect** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by
[`../.ai/prompts/03-technical-design.md`](../.ai/prompts/03-technical-design.md),
produced via the
[`../.ai/skills/db-review/SKILL.md`](../.ai/skills/db-review/SKILL.md) skill, and
constrained by
[`../.ai/rules/postgresql-rules.md`](../.ai/rules/postgresql-rules.md).

## Template

<!-- Copy this structure. Assign DB-NNN per change set and include an ER diagram. -->

### Entity-relationship diagram

```mermaid
erDiagram
    ENTITY_A ||--o{ ENTITY_B : has
    ENTITY_A {
      uuid id PK
      string attribute
    }
    ENTITY_B {
      uuid id PK
      uuid entity_a_id FK
    }
```

### Table changes

**DB-NNN — <table name>**

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| <column> | <type> | <PK / FK / NOT NULL / UNIQUE> | <note> |

- Indexes: <index definitions>
- Upstream: US-NNN, ADR-NNN

### Migration notes

- <Ordering, backfill, or rollback considerations.>

### Downstream hand-off

Each `DB-NNN` is implemented by a backend task (`BE`) in
[`10-implementation-plan.md`](10-implementation-plan.md) and verified by a test
(`QA`) in [`11-test-plan.md`](11-test-plan.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Entity-relationship diagram

```mermaid
erDiagram
    USERS ||--o{ TASK_ASSIGNMENTS : "assigned"
    USERS }o--o{ ROLES : "has"
    TASKS ||--o| TASK_ASSIGNMENTS : "assigned via"
    USERS {
      uuid id PK
      string email UK
      string password_hash
      uuid tenant_id
    }
    ROLES {
      uuid id PK
      string name
      uuid tenant_id
    }
    TASKS {
      uuid id PK
      string title
      string status
      uuid tenant_id
    }
    TASK_ASSIGNMENTS {
      uuid id PK
      uuid task_id FK
      uuid user_id FK
    }
```

### Table changes

**DB-001 — `users`**

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | generated |
| email | varchar(255) | UNIQUE, NOT NULL | login identifier |
| password_hash | varchar(255) | NOT NULL | bcrypt hash (`NFR-001`) |
| tenant_id | uuid | NOT NULL | tenant isolation (`ADR-002`) |

- Indexes: unique index on `(email)`; index on `(tenant_id)`.
- Upstream: US-001, ADR-001.

**DB-002 — `roles`, `tasks`, `task_assignments`**

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| roles.id | uuid | PK | |
| roles.name | varchar(100) | NOT NULL | |
| roles.tenant_id | uuid | NOT NULL | scoped per tenant (`ADR-002`) |
| tasks.id | uuid | PK | |
| tasks.title | varchar(255) | NOT NULL | |
| tasks.status | varchar(50) | NOT NULL | |
| tasks.tenant_id | uuid | NOT NULL | scoped per tenant |
| task_assignments.id | uuid | PK | |
| task_assignments.task_id | uuid | FK → tasks.id, NOT NULL | one assignment per task |
| task_assignments.user_id | uuid | FK → users.id, NOT NULL | |

- Indexes: unique index on `task_assignments(task_id)`; index on
  `roles(tenant_id)` and `tasks(tenant_id)`.
- Upstream: US-002, ADR-002.

### Migration notes

- Create `users` before `task_assignments` (foreign-key dependency).
- All tenant-scoped tables carry `tenant_id` from the first migration so no
  backfill is needed.

### Downstream hand-off

`DB-001` is implemented by `BE-001` and tested by `QA-001`; `DB-002` by `BE-002`
and `QA-002`, as recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
