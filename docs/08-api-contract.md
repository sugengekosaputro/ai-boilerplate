# 08 — API Contract

## Purpose

Specify the HTTP API the system exposes: every endpoint's method, path, request
shape, response shape, and status codes, plus its authentication requirements.
The API contract is the agreement the frontend and backend implement against and
the surface the test plan exercises.

## Owned Traceable_ID types

- `API` — API Contract. Each `API-NNN` links upstream to a `US` and an `ADR`,
  and downstream to `BE`, `FE`, and `QA`.

## Referenced Traceable_ID types

- `US` — the user story each endpoint serves.
- `ADR` — the decision that shaped the contract.
- `DB` — the data the endpoint reads or writes.
- `BE`, `FE`, `QA` — referenced downstream as the contract is implemented and
  tested.

## Lifecycle stage

Design. Owned by the **Architect** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by
[`../.ai/prompts/03-technical-design.md`](../.ai/prompts/03-technical-design.md)
and scored with
[`../.ai/evals/technical-design-rubric.md`](../.ai/evals/technical-design-rubric.md).

## Template

<!-- Copy this structure. Assign API-NNN to each endpoint and link it to a US and an ADR. -->

### Endpoint table

| ID | Method | Path | Request | Response | Status codes | Auth | Upstream US |
|----|--------|------|---------|----------|--------------|------|-------------|
| API-NNN | <GET/POST/PUT/DELETE> | <path> | <body / params> | <body shape> | <e.g. 200, 400, 401> | <none / bearer> | US-NNN |

### Authentication requirements

- <Which endpoints require a token, and what scope/role each needs.>

### Linkage

- Each `API-NNN` links to its `US` (purpose), `ADR` (decision), and `DB`
  (data). Record links in
  [`traceability/requirements.yml`](traceability/requirements.yml).

### Downstream hand-off

Endpoints become backend tasks (`BE`) and frontend tasks (`FE`) in
[`10-implementation-plan.md`](10-implementation-plan.md) and test cases (`QA`)
in [`11-test-plan.md`](11-test-plan.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Endpoint table

| ID | Method | Path | Request | Response | Status codes | Auth | Upstream US |
|----|--------|------|---------|----------|--------------|------|-------------|
| API-001 | POST | `/auth/login` | `{ email, password }` | `{ token, expiresIn }` | 200, 400, 401 | none | US-001 |
| API-002 | POST | `/roles` | `{ name }` | `{ id, name, tenantId }` | 201, 400, 401, 403 | bearer (admin) | US-002 |
| API-002 | POST | `/tasks/{id}/assign` | `{ userId }` | `{ taskId, userId }` | 200, 400, 401, 403, 404 | bearer (admin) | US-002 |

### Authentication requirements

- `API-001` (`POST /auth/login`) is public; on success it issues the JWT
  session token decided in
  [`adr/ADR-001-auth-strategy.md`](adr/ADR-001-auth-strategy.md).
- `API-002` endpoints require a valid bearer token with the admin role and are
  scoped to the caller's tenant per
  [`adr/ADR-002-multitenancy-strategy.md`](adr/ADR-002-multitenancy-strategy.md).

### Linkage

- `API-001` ← `US-001`, `ADR-001`; reads/writes `DB-001` (`users`).
- `API-002` ← `US-002`, `ADR-002`; reads/writes `DB-002` (`roles`, `tasks`,
  `task_assignments`).

### Downstream hand-off

`API-001` drives `BE-001`/`FE-001` and is tested by `QA-001`; `API-002` drives
`BE-002`/`FE-002` and is tested by `QA-002`, as recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
