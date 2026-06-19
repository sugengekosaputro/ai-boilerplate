# 04 — Domain Model

## Purpose

Establish the shared vocabulary of the system: the core entities, their
attributes, and the relationships between them. The domain model gives every
later document — user stories, API contract, and database design — a consistent
set of concepts to reference, reducing ambiguity across the lifecycle.

## Owned Traceable_ID types

- None. The domain model describes concepts and relationships; concrete
  Traceable_IDs are owned by `05`/`08`/`09`. It references those IDs rather than
  minting its own.

## Referenced Traceable_ID types

- `US` — the user stories whose nouns become domain entities.
- `DB`, `API` — referenced downstream, where entities become tables and
  resources.

## Lifecycle stage

Design. Owned by the **Architect** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by
[`../.ai/prompts/03-technical-design.md`](../.ai/prompts/03-technical-design.md).

## Template

<!-- Copy this structure. Reference US/DB/API IDs; do not mint new IDs here. -->

### Glossary

- <Term>: <precise definition in the project's language>

### Entities

| Entity | Description | Key attributes |
|--------|-------------|----------------|
| <Entity> | <what it represents> | <attribute list> |

### Relationships

- <Entity A> <relationship> <Entity B> (<cardinality, e.g. one-to-many>)

### Domain diagram

```mermaid
classDiagram
    class EntityA {
      +id
      +attribute
    }
    class EntityB {
      +id
    }
    EntityA "1" --> "*" EntityB : relationship
```

### Invariants

- <Business rule that must always hold for these entities.>

### Downstream hand-off

Entities map to `DB` tables in [`09-db-design.md`](09-db-design.md) and to
`API` resources in [`08-api-contract.md`](08-api-contract.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. Related IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Glossary

- **User**: an authenticated person who can log in and be assigned tasks.
- **Role**: a named set of permissions an admin defines within a tenant.
- **Task**: a unit of work that can be assigned to a user.
- **Tenant**: an isolation boundary; data of one tenant is invisible to others.

### Entities

| Entity | Description | Key attributes |
|--------|-------------|----------------|
| User | A person who authenticates and owns tasks | id, email, password_hash, tenant_id |
| Role | A named permission set within a tenant | id, name, tenant_id |
| Task | A unit of work | id, title, status, tenant_id |
| TaskAssignment | Links a task to the user it is assigned to | id, task_id, user_id |

### Relationships

- A User has many Roles, and a Role has many Users (many-to-many within a tenant).
- A Task is assigned to one User via a TaskAssignment (one-to-one per assignment).
- Every entity belongs to exactly one Tenant (one-to-many).

### Domain diagram

```mermaid
classDiagram
    class User {
      +id
      +email
      +password_hash
      +tenant_id
    }
    class Role {
      +id
      +name
      +tenant_id
    }
    class Task {
      +id
      +title
      +status
      +tenant_id
    }
    class TaskAssignment {
      +id
      +task_id
      +user_id
    }
    User "*" --> "*" Role : has
    Task "1" --> "1" TaskAssignment : assigned via
    TaskAssignment "*" --> "1" User : to
```

### Invariants

- A Task may be assigned to at most one User at a time.
- A User can only see Roles and Tasks within their own Tenant (see
  [`adr/ADR-002-multitenancy-strategy.md`](adr/ADR-002-multitenancy-strategy.md)).

### Downstream hand-off

These entities become the `users`, `roles`, `tasks`, and `task_assignments`
tables (`DB-001`, `DB-002`) in [`09-db-design.md`](09-db-design.md) and the
auth/role/task resources (`API-001`, `API-002`) in
[`08-api-contract.md`](08-api-contract.md).
