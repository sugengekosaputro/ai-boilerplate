# 02 — Product Requirements Document (PRD)

## Purpose

Expand each business requirement (`BR`) into scoped, measurable **product
requirements** (`PRD`). The PRD defines what the product must do, for whom, and
how success is measured, bridging the gap between business intent and the user
stories, NFRs, and design that follow.

## Owned Traceable_ID types

- `PRD` — Product Requirement. Each `PRD-NNN` links upstream to one or more
  `BR` and downstream to `US` and `NFR`.

## Referenced Traceable_ID types

- `BR` — upstream source of each product requirement.
- `US`, `NFR` — referenced downstream as the product requirement is refined.

## Lifecycle stage

Product Definition. Owned by the **Product Manager** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/02-prd.md`](../.ai/prompts/02-prd.md), produced via the
[`../.ai/skills/prd-generator/SKILL.md`](../.ai/skills/prd-generator/SKILL.md)
skill, and scored with
[`../.ai/evals/requirement-quality-rubric.md`](../.ai/evals/requirement-quality-rubric.md).

## Template

<!-- Copy this structure. Assign a fresh PRD-NNN to each requirement and link it upstream to a BR. -->

### Problem statement & goals

<Summarize the problem and the product goals that address it.>

### Target users & personas

- <Persona name>: <needs, context, and what they want to accomplish>

### In scope / out of scope

- In scope: <capabilities this product release will deliver>
- Out of scope: <explicitly deferred or excluded capabilities>

### Product requirements

| ID | Product requirement | Upstream BR | Notes |
|----|---------------------|-------------|-------|
| PRD-NNN | <What the product must do> | BR-NNN | <scope or constraint note> |

### Success metrics

- <Measurable metric that indicates the product requirement is met>

### Open questions

- <Unresolved question to track to closure>

### Downstream hand-off

Each `PRD-NNN` is refined into `US`/`AC` in
[`05-user-stories.md`](05-user-stories.md) and into `NFR` in
[`06-nfr.md`](06-nfr.md). Record links in
[`traceability/requirements.yml`](traceability/requirements.yml).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Problem statement & goals

Provide secure access for users and role/task management for administrators, so
teams can collaborate safely within isolated tenants.

### Target users & personas

- **End user**: signs in with email and password to access their assigned
  tasks.
- **Team admin**: creates roles and assigns tasks to users within their tenant.

### In scope / out of scope

- In scope: email/password authentication; CRUD for roles; task assignment.
- Out of scope: social login, password reset emails, and billing.

### Product requirements

| ID | Product requirement | Upstream BR | Notes |
|----|---------------------|-------------|-------|
| PRD-001 | The product must let users authenticate with email and password and authorize access based on role | BR-001 | Drives `US-001`, `NFR-001` |
| PRD-002 | The product must let admins create roles and assign tasks to users within their tenant | BR-002 | Drives `US-002`, `NFR-002` |

### Success metrics

- 100% of protected endpoints reject unauthenticated requests.
- Admins can create a role and assign a task in under 3 steps in the UI.

### Open questions

- Should role definitions be tenant-scoped or global? (Resolved during design:
  tenant-scoped — see [`adr/ADR-002-multitenancy-strategy.md`](adr/ADR-002-multitenancy-strategy.md).)

### Downstream hand-off

`PRD-001` derives `US-001` and `NFR-001`; `PRD-002` derives `US-002` and
`NFR-002`. All links are recorded in
[`traceability/requirements.yml`](traceability/requirements.yml).
