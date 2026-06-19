# 06 — Non-Functional Requirements (NFR)

## Purpose

Capture the **quality attributes** the system must satisfy — performance,
security, scalability, availability, and observability — each as a measurable
target rather than a vague aspiration. NFRs constrain the design (`ADR`), shape
the tests (`QA`), and define the monitoring signals (`OBS`) released to
production.

## Owned Traceable_ID types

- `NFR` — Non-functional Requirement. Each `NFR-NNN` links upstream to a `PRD`
  and downstream to `ADR`, `QA`, and `OBS`.

## Referenced Traceable_ID types

- `PRD` — upstream source of each NFR.
- `ADR`, `QA`, `OBS` — referenced downstream as the NFR is designed for, tested,
  and monitored.

## Lifecycle stage

Product Definition. Owned by the **Product Manager** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/02-prd.md`](../.ai/prompts/02-prd.md) and scored with
[`../.ai/evals/requirement-quality-rubric.md`](../.ai/evals/requirement-quality-rubric.md).
Production standards live in
[`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md).

## Template

<!-- Copy this structure. Assign NFR-NNN and give every NFR a measurable target. -->

### NFR list

| ID | Category | Requirement | Measurable target | Upstream PRD |
|----|----------|-------------|-------------------|--------------|
| NFR-NNN | <performance / security / scalability / availability / observability> | <quality statement> | <number + unit + condition> | PRD-NNN |

### Verification approach

- <How each target will be measured or tested (load test, scan, metric).>

### Downstream hand-off

Each `NFR-NNN` informs design decisions (`ADR`), is verified by tests (`QA`),
and is monitored in production (`OBS`). Record links in
[`traceability/requirements.yml`](traceability/requirements.yml).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### NFR list

| ID | Category | Requirement | Measurable target | Upstream PRD |
|----|----------|-------------|-------------------|--------------|
| NFR-001 | Performance / Security | Authentication must be fast and store passwords safely | Auth response < 300 ms p95; passwords hashed with bcrypt (cost ≥ 10) | PRD-001 |
| NFR-002 | Scalability / Security | CRUD must be tenant-isolated and responsive under load | CRUD list response < 500 ms p95; zero cross-tenant data leakage | PRD-002 |

### Verification approach

- `NFR-001`: load-test the login endpoint for p95 latency; verify bcrypt hashing
  in code review and tests (`QA-001`).
- `NFR-002`: load-test the role/task list endpoints; add an automated test that
  one tenant cannot read another tenant's rows (`QA-002`).

### Downstream hand-off

`NFR-001` drives `ADR-001` (JWT session tokens), is verified by `QA-001`, and is
monitored by `OBS-001`. `NFR-002` drives `ADR-002` (multitenancy), is verified
by `QA-002`, and is monitored by `OBS-002`. All links are recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
