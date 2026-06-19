# 12 — Production Readiness

## Purpose

Confirm the system is ready to operate in production and stays observable once it
is there: a readiness checklist tied to the production rules, and a set of
observability signals (metrics, logs, traces, alerts) each linked to the
non-functional requirement and test it safeguards. This document is how the
Reviewer/QA agent gates release and defines what is watched afterward.

## Owned Traceable_ID types

- `OBS` — Monitoring/Observability signal. Each `OBS-NNN` links upstream to `NFR`
  and `QA`; it is a leaf in the traceability graph.

## Referenced Traceable_ID types

- `NFR` — the non-functional target each signal safeguards.
- `QA` — the test whose behavior is monitored in production.

## Lifecycle stage

Release. Owned by the **Reviewer/QA** (see [`../.ai/agents.md`](../.ai/agents.md)).
Driven by [`../.ai/prompts/06-release.md`](../.ai/prompts/06-release.md), produced
via the
[`../.ai/skills/production-readiness/SKILL.md`](../.ai/skills/production-readiness/SKILL.md)
skill, scored with
[`../.ai/evals/production-readiness-rubric.md`](../.ai/evals/production-readiness-rubric.md),
and gated against
[`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md).

## Template

<!-- Copy this structure. Tie each checklist item to production-rules.md and assign OBS-NNN to each signal. -->

### Readiness checklist

Each item maps to a constraint in
[`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md).

| Check | Production rule | Status |
|-------|-----------------|--------|
| <readiness item, e.g. secrets externalized> | <rule reference> | <pass / fail / n/a> |

### Observability signals

| ID | Signal | Metrics | Logs | Traces | Alert | Upstream NFR | Upstream QA |
|----|--------|---------|------|--------|-------|--------------|-------------|
| OBS-NNN | <what is observed> | <metric(s)> | <log event(s)> | <span(s)> | <threshold + action> | NFR-NNN | QA-NNN |

### Linkage

- Each `OBS-NNN` links upstream to its `NFR` and `QA`. Record links in
  [`traceability/requirements.yml`](traceability/requirements.yml).

### Release gate

- <The release proceeds only when every checklist item passes and every
  observability signal has a defined alert and owner.>

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Readiness checklist

| Check | Production rule | Status |
|-------|-----------------|--------|
| Passwords stored as bcrypt hashes; no secrets in source | [`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md) | pass |
| JWT signing key sourced from environment/secret store, not committed | [`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md) | pass |
| Health and readiness endpoints exposed | [`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md) | pass |
| Structured logs emitted with tenant context (no PII in plaintext) | [`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md) | pass |
| Alerts routed to an on-call owner | [`../.ai/rules/production-rules.md`](../.ai/rules/production-rules.md) | pass |

### Observability signals

| ID | Signal | Metrics | Logs | Traces | Alert | Upstream NFR | Upstream QA |
|----|--------|---------|------|--------|-------|--------------|-------------|
| OBS-001 | Login success/failure rate | `auth_login_total{result}`, p95 login latency | login attempt with result + masked email | `POST /auth/login` span | page on-call if failure rate > 20% over 5 min **or** p95 latency > 300 ms (`NFR-001`) | NFR-001 | QA-001 |
| OBS-002 | CRUD error rate & tenant isolation | `crud_errors_total{op}`, `tenant_isolation_violations_total` | role/task mutation with tenant_id; any cross-tenant access flagged | `POST /roles`, `POST /tasks/{id}/assign` spans | page on-call if any `tenant_isolation_violations_total` > 0 **or** CRUD error rate > 5% over 5 min (`NFR-002`) | NFR-002 | QA-002 |

### Linkage

- `OBS-001` ← `NFR-001`, `QA-001`: it watches the login latency/hashing target
  proven by the login tests.
- `OBS-002` ← `NFR-002`, `QA-002`: it watches the per-tenant isolation and CRUD
  latency target proven by the role/task tests.

### Release gate

- All five checklist items pass and both `OBS-001` and `OBS-002` have defined
  alert thresholds and an on-call owner, so the Auth + CRUD Case Study is cleared
  for release. Links are recorded in
  [`traceability/requirements.yml`](traceability/requirements.yml).
