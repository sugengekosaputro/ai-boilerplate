# Traceable ID Scheme

This document defines the **Traceable ID** scheme used across the entire
Boilerplate. Every artifact produced along the idea-to-production lifecycle
carries a Traceable ID, and the [`requirements.yml`](requirements.yml) record
plus the [`traceability-matrix.md`](traceability-matrix.md) link those IDs from
business need down to tests and observability.

This scheme is the single source of truth for ID format and ownership. It is
referenced from the knowledge layer (`.ai/agents.md`, `.ai/README.md`) and
enforced by [`../../scripts/validate-traceability.sh`](../../scripts/validate-traceability.sh).

---

## ID Format

A Traceable ID is an uppercase **prefix**, a hyphen, and a zero-padded
**three-digit decimal number** in the range `001`–`999`.

```text
PREFIX-NNN          e.g. BR-001, US-042, OBS-999
```

Formally, a valid ID matches this regular expression:

```text
^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$
```

Rules:

- The prefix MUST be one of the 12 defined prefixes listed below.
- The number MUST be exactly three digits, zero-padded (`001`, not `1`).
- The separator MUST be a single hyphen (`-`).
- IDs are case-sensitive; the prefix is always uppercase.

Examples that are **valid**: `BR-001`, `API-008`, `OBS-100`.
Examples that are **invalid**: `BR-1` (not three digits), `BR-0001` (four
digits), `br-001` (lowercase prefix), `XYZ-001` (unknown prefix), `BR001`
(missing hyphen).

---

## The 12 Prefixes

Each ID belongs to a prefix that declares its **meaning**, the **agent** that
owns it, and the **lifecycle stage** at which it originates. IDs form a directed
acyclic graph that flows from `BR` (the root business need) toward `OBS`/`QA`
(the leaves). "Upstream" means the requirement(s) an artifact derives from;
"downstream" means the artifacts derived from it.

| Prefix | Meaning | Owning Agent | Originating Stage | Typical Upstream | Typical Downstream |
|--------|---------|--------------|-------------------|------------------|--------------------|
| `BR`  | Business Requirement | Business Analyst | Discovery | (root) | `PRD` |
| `PRD` | Product Requirement | Product Manager | Product Definition | `BR` | `US`, `NFR` |
| `US`  | User Story | Product Manager | Product Definition | `PRD` | `AC`, `API`, `BE`, `FE` |
| `AC`  | Acceptance Criteria | Product Manager | Product Definition | `US` | `QA` |
| `NFR` | Non-functional Requirement | Product Manager | Product Definition | `PRD` | `ADR`, `OBS`, `QA` |
| `ADR` | Architecture Decision Record | Architect | Design | `NFR`, `US` | `API`, `DB`, `BE` |
| `API` | API Contract | Architect | Design | `US`, `ADR` | `BE`, `FE`, `QA` |
| `DB`  | Database Change | Architect | Design | `US`, `ADR` | `BE`, `QA` |
| `BE`  | Backend Task | Implementer | Implementation | `API`, `DB`, `US` | `QA` |
| `FE`  | Frontend Task | Implementer | Implementation | `API`, `US` | `QA` |
| `QA`  | Test Case | Reviewer/QA | Review | `AC`, `BE`, `FE`, `API`, `DB` | `OBS` |
| `OBS` | Monitoring/Observability | Reviewer/QA | Release | `NFR`, `QA` | (leaf) |

---

## Linkage Semantics and the Reachability Invariant

- IDs form a **directed acyclic graph (DAG)** flowing from `BR` (root) to
  `OBS`/`QA` (leaves).
- Every `upstream`/`downstream` link recorded in
  [`requirements.yml`](requirements.yml) MUST be **bidirectionally consistent**:
  whenever `X.downstream` contains `Y`, then `Y.upstream` MUST contain `X`, and
  vice versa.
- Every ID listed in any `upstream` or `downstream` list MUST also exist as a
  key in `requirements.yml` (**referential integrity**).
- The headline invariant is **reachability**: every `BR` MUST reach at least one
  `QA` by following downstream links. A `BR` from which no `QA` is reachable is
  reported as a **gap** by the validation script.

---

## Where IDs Are Assigned

Each ID is assigned by the lifecycle document that owns its type. The originating
documents are:

| Prefix | Originating Document |
|--------|----------------------|
| `BR`  | [`../01-business-analysis.md`](../01-business-analysis.md) |
| `PRD` | [`../02-prd.md`](../02-prd.md) |
| `US`, `AC` | [`../05-user-stories.md`](../05-user-stories.md) |
| `NFR` | [`../06-nfr.md`](../06-nfr.md) |
| `ADR` | [`../adr/`](../adr/) |
| `API` | [`../08-api-contract.md`](../08-api-contract.md) |
| `DB`  | [`../09-db-design.md`](../09-db-design.md) |
| `BE`, `FE` | [`../10-implementation-plan.md`](../10-implementation-plan.md) |
| `QA`  | [`../11-test-plan.md`](../11-test-plan.md) |
| `OBS` | [`../12-production-readiness.md`](../12-production-readiness.md) |
