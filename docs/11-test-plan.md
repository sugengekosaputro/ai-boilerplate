# 11 — Test Plan

## Purpose

Define how the system is verified: a list of test cases, each with a type and a
link to the acceptance criteria and implementation tasks it exercises, plus a
coverage map proving every acceptance criterion is covered by at least one test.
The test plan is how the Reviewer/QA agent turns acceptance criteria into
executable verification.

## Owned Traceable_ID types

- `QA` — Test Case. Each `QA-NNN` links upstream to `AC`, `NFR`, `API`, `DB`,
  `BE`, and `FE`, and downstream to `OBS`.

## Referenced Traceable_ID types

- `AC` — the acceptance criteria a test verifies.
- `NFR` — the non-functional target a test asserts.
- `API`, `DB` — the contract and schema under test.
- `BE`, `FE` — the implementation tasks the test covers.
- `OBS` — referenced downstream as tested behavior is monitored in production.

## Lifecycle stage

Review. Owned by the **Reviewer/QA** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by [`../.ai/prompts/05-review.md`](../.ai/prompts/05-review.md), produced
via the [`../.ai/skills/code-review/SKILL.md`](../.ai/skills/code-review/SKILL.md)
skill, and scored with
[`../.ai/evals/code-review-rubric.md`](../.ai/evals/code-review-rubric.md).

## Template

<!-- Copy this structure. Assign QA-NNN to each test case and ensure every AC maps to ≥1 QA. -->

### Test case list

| ID | Test case | Type | Upstream AC | Upstream BE/FE | Upstream API/DB | NFR |
|----|-----------|------|-------------|----------------|-----------------|-----|
| QA-NNN | <what the test verifies> | <unit/integration/e2e/property> | AC-NNN | BE-NNN, FE-NNN | API-NNN, DB-NNN | NFR-NNN |

### Coverage map (each AC → ≥1 QA)

| Acceptance Criterion | Covering Test Case(s) |
|----------------------|-----------------------|
| AC-NNN | QA-NNN |

- <Confirm no AC row is empty; every acceptance criterion is covered by at least
  one test case.>

### Linkage

- Each `QA-NNN` links upstream to its `AC` (and relevant `BE`/`FE`/`API`/`DB`/
  `NFR`) and downstream to an `OBS`. Record links in
  [`traceability/requirements.yml`](traceability/requirements.yml).

### Downstream hand-off

Verified behaviors are monitored in production via observability signals (`OBS`)
in [`12-production-readiness.md`](12-production-readiness.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Test case list

| ID | Test case | Type | Upstream AC | Upstream BE/FE | Upstream API/DB | NFR |
|----|-----------|------|-------------|----------------|-----------------|-----|
| QA-001 | Login returns a session token for valid credentials and rejects invalid ones (401) | integration | AC-001 | BE-001, FE-001 | API-001, DB-001 | NFR-001 |
| QA-001 | Password hashing uses bcrypt and login p95 latency < 300 ms | property | AC-001 | BE-001 | API-001 | NFR-001 |
| QA-002 | Creating a role persists it; assigning a task links it to a user | integration | AC-002 | BE-002, FE-002 | API-002, DB-002 | NFR-002 |
| QA-002 | Tenant A cannot read or mutate tenant B's roles or tasks | e2e | AC-002 | BE-002 | API-002, DB-002 | NFR-002 |

### Coverage map (each AC → ≥1 QA)

| Acceptance Criterion | Covering Test Case(s) |
|----------------------|-----------------------|
| AC-001 (valid credentials issue a token; invalid rejected) | QA-001 |
| AC-002 (role creation persists; task assignment links to a user) | QA-002 |

- Every acceptance criterion in the Case Study maps to at least one test case:
  `AC-001` → `QA-001`, `AC-002` → `QA-002`. No AC is left uncovered.

### Linkage

- `QA-001` ← `AC-001`, `NFR-001`, `API-001`, `DB-001`, `BE-001`, `FE-001`;
  downstream `OBS-001`.
- `QA-002` ← `AC-002`, `NFR-002`, `API-002`, `DB-002`, `BE-002`, `FE-002`;
  downstream `OBS-002`.

### Downstream hand-off

`QA-001` is monitored by `OBS-001` and `QA-002` by `OBS-002` in
[`12-production-readiness.md`](12-production-readiness.md), as recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
