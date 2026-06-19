# Eval: technical-design-rubric

## Scores artifact type

Design artifacts: [`../../docs/07-architecture.md`](../../docs/07-architecture.md),
[`../../docs/08-api-contract.md`](../../docs/08-api-contract.md),
[`../../docs/09-db-design.md`](../../docs/09-db-design.md), and the ADRs under
[`../../docs/adr/`](../../docs/adr/).

## Scores Traceable_ID types

`ADR`, `API`, `DB` (referencing upstream `US`, `AC`, `NFR`).

## Scoring scale

Each criterion is scored on a 0–4 scale:

| Score | Level | Meaning |
|-------|-------|---------|
| 0 | Absent | The quality is missing entirely. |
| 1 | Poor | Present but mostly inadequate; major rework needed. |
| 2 | Fair | Partially meets the bar; notable gaps remain. |
| 3 | Good | Meets the bar with minor issues. |
| 4 | Excellent | Fully meets the bar; no rework needed. |

A design artifact passes when every criterion scores **3 or higher**.

## Criteria

| Criterion | 0 | 1 | 2 | 3 | 4 |
|-----------|---|---|---|---|---|
| **Requirement coverage** | No link to requirements | Few `US`/`NFR` addressed | Some requirements addressed | Most `US`/`AC`/`NFR` addressed by a design element | Every driving `US`/`AC`/`NFR` is addressed and linked |
| **NFR satisfaction** | NFRs ignored | NFRs named only | Some NFRs designed for | Most `NFR` met by a concrete choice or `ADR` | Every `NFR` met by a concrete, justified design choice |
| **API contract quality** | No contract | Endpoints unclear | Partial method/path/schema | Most endpoints fully specified with status codes and auth | Every `API` endpoint fully specifies method, path, request, response, status codes, and auth |
| **Data design soundness** | No model | Entities only | Partial constraints/indexes | Most `DB` changes specify columns, constraints, indexes | Every `DB` change specifies columns, types, constraints, indexes, and migration notes |
| **Decision justification (ADRs)** | No ADRs | Decisions unrecorded | Some ADRs lack context/consequences | Most `ADR`s state status, context, decision, consequences | Every significant decision is an `ADR` with status, context, decision, consequences, and related IDs |
| **Traceability** | No IDs | IDs missing or malformed | Some IDs/links present | Valid IDs with most upstream links | Every `ADR`/`API`/`DB` has a valid ID and correct upstream link in `requirements.yml` |
