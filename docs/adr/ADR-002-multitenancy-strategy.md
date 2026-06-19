# ADR-002: Multitenancy Strategy

> Case Study record for the Auth + CRUD example. IDs are defined in
> [`../traceability/requirements.yml`](../traceability/requirements.yml).

## Status

accepted

## Context

Teams must manage roles and task assignments in isolation from one another
(`BR-002`, `US-002`), and `NFR-002` requires CRUD operations to be isolated per
tenant with list responses under 500 ms p95. We need a tenancy model that keeps
each tenant's data separate, is cheap to operate for an early-stage product, and
is straightforward for an AI coding agent to apply uniformly across every table
and query.

## Decision

We will use a **shared schema with a `tenant_id` column** on every tenant-scoped
table (`roles`, `tasks`, `task_assignments`, `users` — see `DB-002`/`DB-001`).
Every query is filtered by the `tenant_id` carried in the JWT claim issued by the
auth strategy in [`ADR-001-auth-strategy.md`](ADR-001-auth-strategy.md). The
role and task-assignment endpoints (`API-002`) scope all reads and writes to the
caller's tenant, and indexes include `tenant_id` to meet the latency target.

## Consequences

- **Easier**: a single schema and migration path keeps operational cost low; the
  `tenant_id` claim from the JWT makes scoping uniform across all endpoints.
- **Harder**: isolation is enforced in application code rather than by physical
  separation, so every query must be tenant-filtered — a missed filter is a
  cross-tenant leak. We mitigate this with a mandatory tenant filter at the data
  layer and a dedicated isolation test.
- **Follow-up**: tenant isolation and CRUD error rate are monitored by `OBS-002`,
  and isolation is verified by `QA-002` (including a cross-tenant access test).

## Related Traceable_IDs

- Upstream: NFR-002, US-002
- Downstream: API-002, DB-002, BE-002
