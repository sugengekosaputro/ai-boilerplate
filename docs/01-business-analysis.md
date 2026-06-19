# 01 — Business Analysis

## Purpose

Translate the framing in [`00-project-brief.md`](00-project-brief.md) into
concrete, testable **business requirements** (`BR`). This document is where each
business need first receives a Traceable_ID, becoming the root of a traceability
thread that flows downstream to product requirements, design, implementation,
tests, and observability.

## Owned Traceable_ID types

- `BR` — Business Requirement. Each `BR-NNN` is defined here and is the root
  (no upstream) of a traceability thread.

## Referenced Traceable_ID types

- `PRD` — referenced downstream; the Product Manager derives product
  requirements from each `BR` in [`02-prd.md`](02-prd.md).

## Lifecycle stage

Discovery. Owned by the **Business Analyst** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/01-discovery.md`](../.ai/prompts/01-discovery.md) and scored
with [`../.ai/evals/requirement-quality-rubric.md`](../.ai/evals/requirement-quality-rubric.md).

## Template

<!-- Copy this structure. Assign a fresh BR-NNN to each requirement and record it in traceability/requirements.yml. -->

### Context summary

<Restate the problem and audience from the project brief in one short paragraph.>

### Business requirements

| ID | Business requirement | Rationale | Source |
|----|----------------------|-----------|--------|
| BR-NNN | <A clear, testable statement of a business need> | <Why it matters to the business> | <stakeholder / brief reference> |

### Stakeholder notes

- <Open question, dependency, or assumption to confirm with stakeholders>

### Downstream hand-off

Each `BR-NNN` is handed to the Product Manager, who derives one or more
`PRD-NNN` in [`02-prd.md`](02-prd.md). Record every `BR` and its downstream
`PRD` links in [`traceability/requirements.yml`](traceability/requirements.yml).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. The IDs below are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Context summary

The project needs secure user access and the ability for administrators to
manage roles and assign tasks, isolated per tenant.

### Business requirements

| ID | Business requirement | Rationale | Source |
|----|----------------------|-----------|--------|
| BR-001 | Users must access the system securely | Protects user data and limits access to authenticated users | [`00-project-brief.md`](00-project-brief.md) |
| BR-002 | Teams must manage roles and task assignments | Lets administrators organize who does what within a tenant | [`00-project-brief.md`](00-project-brief.md) |

### Stakeholder notes

- Multitenancy is required: one team's roles and tasks must never be visible to
  another team (carried downstream into `NFR-002`).
- Password handling must follow security best practice (carried downstream into
  `NFR-001`).

### Downstream hand-off

`BR-001` derives `PRD-001` (authentication & authorization product scope) and
`BR-002` derives `PRD-002` (role & task assignment product scope), both defined
in [`02-prd.md`](02-prd.md) and linked in
[`traceability/requirements.yml`](traceability/requirements.yml).
