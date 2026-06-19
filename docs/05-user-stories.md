# 05 — User Stories & Acceptance Criteria

## Purpose

Express the product requirements as **user stories** (`US`) from the user's
point of view, each with testable **acceptance criteria** (`AC`) written in EARS
form. These stories and criteria are the contract the Implementer builds against
and the Reviewer/QA tests against.

## Owned Traceable_ID types

- `US` — User Story. Each `US-NNN` links upstream to a `PRD`.
- `AC` — Acceptance Criteria. Each `AC-NNN` links upstream to its `US` and
  downstream to at least one `QA`.

## Referenced Traceable_ID types

- `PRD` — upstream source of each user story.
- `QA` — referenced downstream; every `AC` must be covered by a test.

## Lifecycle stage

Product Definition. Owned by the **Product Manager** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/02-prd.md`](../.ai/prompts/02-prd.md), produced via the
[`../.ai/skills/mvp-breakdown/SKILL.md`](../.ai/skills/mvp-breakdown/SKILL.md)
skill, and scored with
[`../.ai/evals/requirement-quality-rubric.md`](../.ai/evals/requirement-quality-rubric.md).

### EARS forms used for acceptance criteria

- **Ubiquitous**: THE <system> SHALL <response>.
- **Event-driven**: WHEN <trigger> THE <system> SHALL <response>.
- **State-driven**: WHILE <state> THE <system> SHALL <response>.
- **Unwanted behavior**: IF <condition> THEN THE <system> SHALL <response>.
- **Optional**: WHERE <feature> THE <system> SHALL <response>.

## Template

<!-- Copy this structure. Assign US-NNN / AC-NNN and write each AC in EARS form. -->

### Story list

| US | Story | Upstream PRD |
|----|-------|--------------|
| US-NNN | As a <role>, I want <capability>, so that <benefit> | PRD-NNN |

### Acceptance criteria (EARS)

**US-NNN — <story title>**

- AC-NNN: WHEN <trigger> THE system SHALL <observable response>.
- AC-NNN: IF <error condition> THEN THE system SHALL <safe response>.

### Coverage note

Each `AC-NNN` must be linked downstream to at least one `QA-NNN` in
[`11-test-plan.md`](11-test-plan.md) and in
[`traceability/requirements.yml`](traceability/requirements.yml).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### Story list

| US | Story | Upstream PRD |
|----|-------|--------------|
| US-001 | As a user, I want to log in with my email and password, so that I can securely access my tasks | PRD-001 |
| US-002 | As an admin, I want to create roles and assign tasks to users, so that my team's work is organized | PRD-002 |

### Acceptance criteria (EARS)

**US-001 — Log in with email and password**

- AC-001 (event-driven): WHEN a user submits valid credentials THE system SHALL
  return a session token.
- AC-001 (unwanted behavior): IF a user submits invalid credentials THEN THE
  system SHALL reject the request and SHALL NOT issue a token.

**US-002 — Create roles and assign tasks**

- AC-002 (event-driven): WHEN an admin creates a role THE system SHALL persist
  the role within the admin's tenant.
- AC-002 (event-driven): WHEN an admin assigns a task to a user THE system SHALL
  link the task to that user.

> Note: `AC-001` and `AC-002` are single Traceable_IDs in
> [`traceability/requirements.yml`](traceability/requirements.yml); the bullets
> above enumerate the EARS clauses each criterion covers.

### Coverage note

`AC-001` is covered by `QA-001` (login success/failure tests) and `AC-002` by
`QA-002` (role creation & task assignment tests), as recorded in
[`11-test-plan.md`](11-test-plan.md) and
[`traceability/requirements.yml`](traceability/requirements.yml).
