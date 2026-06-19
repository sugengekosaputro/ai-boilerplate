# 10 — Implementation Plan

## Purpose

Translate the design artifacts into an executable build plan: an ordered list of
backend and frontend tasks, each linked to the API, database, and user story it
realizes. The implementation plan is the agreement the Implementer works against
and the surface the test plan and reviewers trace code back to.

## Owned Traceable_ID types

- `BE` — Backend Task. Each `BE-NNN` links upstream to `US`, `ADR`, `API`, and
  `DB`, and downstream to `QA`.
- `FE` — Frontend Task. Each `FE-NNN` links upstream to `US` and `API`, and
  downstream to `QA`.

## Referenced Traceable_ID types

- `US` — the user story each task delivers.
- `ADR` — the decision constraining how the task is built.
- `API` — the contract a task implements or consumes.
- `DB` — the schema a backend task persists against.
- `QA` — referenced downstream as each task is tested.

## Lifecycle stage

Implementation. Owned by the **Implementer** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/04-implementation.md`](../.ai/prompts/04-implementation.md),
produced via the
[`../.ai/skills/feature-implementation/SKILL.md`](../.ai/skills/feature-implementation/SKILL.md)
skill, and constrained by
[`../.ai/rules/springboot-rules.md`](../.ai/rules/springboot-rules.md) and
[`../.ai/rules/angular-rules.md`](../.ai/rules/angular-rules.md).

## Template

<!-- Copy this structure. Assign BE-NNN / FE-NNN to each task and link them upstream. -->

### Backend task list

| ID | Task | Upstream API | Upstream DB | Upstream US | Depends on |
|----|------|--------------|-------------|-------------|------------|
| BE-NNN | <backend task summary> | API-NNN | DB-NNN | US-NNN | <BE-NNN / —> |

### Frontend task list

| ID | Task | Upstream API | Upstream US | Depends on |
|----|------|--------------|-------------|------------|
| FE-NNN | <frontend task summary> | API-NNN | US-NNN | <FE-NNN / BE-NNN / —> |

### Sequencing & dependencies

- <Order the tasks so each task's upstream artifacts exist first. Note which
  frontend tasks depend on a backend endpoint being available.>

```mermaid
graph LR
    BE_NNN[BE-NNN] --> FE_NNN[FE-NNN]
```

### Linkage

- Each `BE-NNN` / `FE-NNN` links upstream to its `API`/`DB`/`US` and downstream
  to a `QA`. Record links in
  [`traceability/requirements.yml`](traceability/requirements.yml).

### Downstream hand-off

Every task is verified by a test case (`QA`) in
[`11-test-plan.md`](11-test-plan.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Backend task list

| ID | Task | Upstream API | Upstream DB | Upstream US | Depends on |
|----|------|--------------|-------------|-------------|------------|
| BE-001 | Implement login endpoint & token service (validate credentials, issue JWT session token per `ADR-001`) | API-001 | DB-001 | US-001 | — |
| BE-002 | Implement role & task-assignment endpoints, tenant-scoped per `ADR-002` | API-002 | DB-002 | US-002 | BE-001 |

### Frontend task list

| ID | Task | Upstream API | Upstream US | Depends on |
|----|------|--------------|-------------|------------|
| FE-001 | Build login form & session handling (store token, attach bearer header) | API-001 | US-001 | BE-001 |
| FE-002 | Build role management & task-assignment UI (admin-only views) | API-002 | US-002 | BE-002, FE-001 |

### Sequencing & dependencies

- `BE-001` (login + token service) is built first because every authenticated
  request depends on the session token decided in
  [`adr/ADR-001-auth-strategy.md`](adr/ADR-001-auth-strategy.md).
- `FE-001` consumes `BE-001`'s endpoint, so the login form follows the backend.
- `BE-002` reuses the auth middleware from `BE-001` and applies the tenant
  scoping from [`adr/ADR-002-multitenancy-strategy.md`](adr/ADR-002-multitenancy-strategy.md).
- `FE-002` depends on both `BE-002` (data) and `FE-001` (an authenticated
  session to act within).

```mermaid
graph LR
    BE001[BE-001 login API] --> FE001[FE-001 login form]
    BE001 --> BE002[BE-002 role/task API]
    BE002 --> FE002[FE-002 role/task UI]
    FE001 --> FE002
```

### Linkage

- `BE-001` ← `US-001`, `ADR-001`, `API-001`, `DB-001`; tested by `QA-001`.
- `FE-001` ← `US-001`, `API-001`; tested by `QA-001`.
- `BE-002` ← `US-002`, `ADR-002`, `API-002`, `DB-002`; tested by `QA-002`.
- `FE-002` ← `US-002`, `API-002`; tested by `QA-002`.

### Downstream hand-off

`BE-001`/`FE-001` are verified by `QA-001` and `BE-002`/`FE-002` by `QA-002` in
[`11-test-plan.md`](11-test-plan.md), as recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
