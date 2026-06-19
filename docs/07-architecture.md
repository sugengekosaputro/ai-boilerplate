# 07 — Architecture

## Purpose

Describe the system's structure: its major components, how they interact, the
technology choices behind them, and the cross-cutting concerns (security,
observability) that span the whole system. The architecture ties design
decisions (`ADR`) to the contracts (`API`) and data design (`DB`) that
implement them.

## Owned Traceable_ID types

- None. The architecture document narrates structure and references decisions
  and contracts; `ADR`/`API`/`DB` IDs are owned by their own documents.

## Referenced Traceable_ID types

- `ADR` — the architecture decisions that shape the structure.
- `API` — the contracts each component exposes.
- `DB` — the data stores each component owns.
- `NFR` — the quality targets the architecture must satisfy.

## Lifecycle stage

Design. Owned by the **Architect** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by
[`../.ai/prompts/03-technical-design.md`](../.ai/prompts/03-technical-design.md),
produced via the
[`../.ai/skills/technical-design/SKILL.md`](../.ai/skills/technical-design/SKILL.md)
skill, and scored with
[`../.ai/evals/technical-design-rubric.md`](../.ai/evals/technical-design-rubric.md).

## Template

<!-- Copy this structure. Reference ADR/API/DB/NFR IDs; do not mint new IDs here. -->

### Context & constraints

<Summarize the problem the architecture solves and the constraints (NFRs,
existing systems, team skills) it must respect.>

### Component diagram

```mermaid
graph TD
    Client[Client] --> API[API Layer]
    API --> Service[Service Layer]
    Service --> DB[(Database)]
```

### Components

| Component | Responsibility | Exposes | Depends on |
|-----------|----------------|---------|------------|
| <Component> | <what it does> | <API-NNN> | <DB-NNN / other> |

### Technology choices

| Choice | Rationale | Decision record |
|--------|-----------|-----------------|
| <technology> | <why> | ADR-NNN |

### Cross-cutting concerns

- Security: <how authn/authz is handled> (linked to <NFR-NNN>).
- Observability: <logging, metrics, tracing approach> (linked to <NFR-NNN>).

### Downstream hand-off

Component contracts are specified in [`08-api-contract.md`](08-api-contract.md)
and data stores in [`09-db-design.md`](09-db-design.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Context & constraints

A Spring Boot backend serves an Angular client over REST, backed by PostgreSQL.
It must meet `NFR-001` (fast, secure auth) and `NFR-002` (tenant-isolated,
responsive CRUD).

### Component diagram

```mermaid
graph TD
    UI[Angular Client] --> Gateway[REST API Layer]
    Gateway --> Auth[Auth Service]
    Gateway --> RoleTask[Role & Task Service]
    Auth --> Users[(users table)]
    RoleTask --> Data[(roles / tasks / task_assignments)]
    Auth -. issues .-> JWT[JWT Session Token]
    Gateway -. emits .-> Metrics[Metrics & Alerts]
```

### Components

| Component | Responsibility | Exposes | Depends on |
|-----------|----------------|---------|------------|
| Auth Service | Authenticate users, issue JWT session tokens | API-001 | DB-001 (`users`) |
| Role & Task Service | Create roles, assign tasks, enforce tenant scope | API-002 | DB-002 (`roles`, `tasks`, `task_assignments`) |
| REST API Layer | Route requests, validate input, apply auth filter | API-001, API-002 | Auth Service, Role & Task Service |

### Technology choices

| Choice | Rationale | Decision record |
|--------|-----------|-----------------|
| JWT session tokens | Stateless auth that meets the p95 latency target | ADR-001 |
| Shared schema with `tenant_id` column | Simple, cost-effective tenant isolation | ADR-002 |

### Cross-cutting concerns

- Security: a request filter validates the JWT and resolves the tenant before
  any handler runs (linked to `NFR-001`).
- Observability: login outcomes and CRUD error rates are emitted as metrics with
  alerts (linked to `NFR-001`, `NFR-002`; see `OBS-001`, `OBS-002`).

### Downstream hand-off

The contracts `API-001` and `API-002` are specified in
[`08-api-contract.md`](08-api-contract.md); the tables `DB-001` and `DB-002` in
[`09-db-design.md`](09-db-design.md). Decisions are recorded in
[`adr/ADR-001-auth-strategy.md`](adr/ADR-001-auth-strategy.md) and
[`adr/ADR-002-multitenancy-strategy.md`](adr/ADR-002-multitenancy-strategy.md).
