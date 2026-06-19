# Traceability Matrix — Case Study (Auth + CRUD)

This human-readable matrix presents the **end-to-end** links for the threaded
Case Study, from each Business Requirement (`BR`) through to Observability
(`OBS`). The machine-readable source of these links is
[`requirements.yml`](requirements.yml); every ID appearing in this matrix exists
as a key there. The scheme itself is defined in
[`id-scheme.md`](id-scheme.md).

- **Row 1 (`*-001`)** — Authentication: a user logs in with email and password.
- **Row 2 (`*-002`)** — Role / Task CRUD (+ multitenancy): an admin creates
  roles and assigns tasks to users.

| BR | PRD | US | AC | NFR | ADR | API | DB | BE | FE | QA | OBS |
|----|-----|----|----|-----|-----|-----|----|----|----|----|-----|
| BR-001 | PRD-001 | US-001 | AC-001 | NFR-001 | ADR-001 | API-001 | DB-001 | BE-001 | FE-001 | QA-001 | OBS-001 |
| BR-002 | PRD-002 | US-002 | AC-002 | NFR-002 | ADR-002 | API-002 | DB-002 | BE-002 | FE-002 | QA-002 | OBS-002 |

## How to read a row

Each row is a single end-to-end thread. Reading left to right follows the
**downstream** direction of the DAG defined in
[`id-scheme.md`](id-scheme.md):

- A **business need** (`BR`) becomes a **product requirement** (`PRD`).
- The `PRD` is refined into a **user story** (`US`) with **acceptance criteria**
  (`AC`) and **non-functional requirements** (`NFR`).
- Design captures the decision (`ADR`), the **API contract** (`API`), and the
  **database change** (`DB`).
- Implementation produces a **backend task** (`BE`) and a **frontend task**
  (`FE`).
- Review produces a **test case** (`QA`), and release adds an
  **observability signal** (`OBS`).

Every `BR` in this matrix reaches at least one `QA` by following downstream
links, so [`../../scripts/validate-traceability.sh`](../../scripts/validate-traceability.sh)
reports no gaps for these threads.

## Row → Case Study mapping

| Row | Thread | Summary |
|-----|--------|---------|
| 1 | `*-001` | Authentication — secure login with email and password, JWT session tokens |
| 2 | `*-002` | Role / Task CRUD — role management and task assignment with per-tenant isolation |
