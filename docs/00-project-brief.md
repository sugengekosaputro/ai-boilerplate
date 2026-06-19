# 00 — Project Brief

## Purpose

Capture the one-page framing of the project before any formal analysis begins:
the problem, the audience, the desired outcome, and the constraints. The brief
is the seed document that the Business Analyst expands into business
requirements (`BR`) in [`01-business-analysis.md`](01-business-analysis.md). It
exists so every downstream artifact can be traced back to a single, agreed
statement of intent.

## Owned Traceable_ID types

- None. The project brief is pre-traceability framing; it introduces no
  `PREFIX-NNN` IDs of its own.

## Referenced Traceable_ID types

- `BR` — referenced downstream once the Business Analyst derives business
  requirements from this brief.

## Lifecycle stage

Discovery. Owned by the **Business Analyst** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by the
[`../.ai/prompts/01-discovery.md`](../.ai/prompts/01-discovery.md) prompt.

## Template

<!-- Copy the structure below into a new project. Replace every <placeholder>. Add no IDs here. -->

### Problem statement

<One or two sentences describing the problem this project solves.>

### Target audience / stakeholders

- <Primary user or stakeholder group>
- <Secondary stakeholders, sponsors, or operators>

### Desired outcome / vision

<What does success look like? Describe the end state, not the implementation.>

### Scope at a glance

- In scope: <high-level capability areas in scope for this effort>
- Out of scope: <explicitly excluded areas>

### Constraints & assumptions

- Constraints: <budget, timeline, regulatory, technical constraints>
- Assumptions: <what is assumed true and must be validated later>

### Success signals

- <Observable signal that tells us the outcome was achieved>

### Next step

Hand off to the Business Analyst to derive `BR` IDs in
[`01-business-analysis.md`](01-business-analysis.md).

## Case Study Example

> Worked example for the threaded Case Study (Authentication + CRUD for User,
> Role, and Task assignment). IDs referenced here are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Problem statement

Teams need a secure way for users to sign in and for administrators to manage
roles and assign tasks, without each team rebuilding access control from
scratch.

### Target audience / stakeholders

- End users who log in to access their tasks.
- Team administrators who create roles and assign tasks.
- The platform operations team responsible for security and uptime.

### Desired outcome / vision

A small, secure foundation where authenticated users can sign in and admins can
manage roles and task assignments, with every behavior traceable from business
need to monitoring.

### Scope at a glance

- In scope: email/password authentication; CRUD for roles and task assignment.
- Out of scope: social login, billing, and notifications.

### Constraints & assumptions

- Constraints: data must be isolated per tenant; passwords must never be stored
  in plaintext.
- Assumptions: a PostgreSQL database and a Spring Boot backend are available.

### Success signals

- Users can log in and reach their tasks; admins can create roles and assign
  tasks; security and latency targets are met in production.

### Next step

The Business Analyst derived two business requirements from this brief:
`BR-001` (users must access the system securely) and `BR-002` (teams must manage
roles and task assignments), both recorded in
[`01-business-analysis.md`](01-business-analysis.md).
