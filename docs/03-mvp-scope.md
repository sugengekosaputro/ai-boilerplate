# 03 — MVP Scope

## Purpose

Cut the full product requirement set down to a **minimum viable product**: the
smallest slice that delivers end-to-end value and can be validated quickly. This
document decides which `PRD` items ship first and which are deferred, so the
team builds the riskiest, highest-value path before anything else.

## Owned Traceable_ID types

- None. The MVP scope document selects and prioritizes existing `PRD` items; it
  introduces no new `PREFIX-NNN` IDs.

## Referenced Traceable_ID types

- `PRD` — the product requirements being included in or deferred from the MVP.
- `US` — referenced as the included `PRD` items are broken into user stories.

## Lifecycle stage

Product Definition. Owned by the **Product Manager** (see
[`../.ai/agents.md`](../.ai/agents.md)). Driven by
[`../.ai/prompts/02-prd.md`](../.ai/prompts/02-prd.md) and produced via the
[`../.ai/skills/mvp-breakdown/SKILL.md`](../.ai/skills/mvp-breakdown/SKILL.md)
skill.

## Template

<!-- Copy this structure. Reference existing PRD IDs; do not mint new IDs here. -->

### MVP goal

<One sentence: what the MVP must prove or deliver.>

### Included in MVP

| PRD | Why it is in the MVP | Priority |
|-----|----------------------|----------|
| PRD-NNN | <value / risk justification> | <P0 / P1> |

### Deferred (post-MVP)

| PRD | Why deferred |
|-----|--------------|
| PRD-NNN | <reason for deferral> |

### Slicing notes

- <How included PRD items will be sliced into thin, shippable user stories.>

### Exit criteria

- <Condition that signals the MVP is complete and ready to validate.>

### Downstream hand-off

Included `PRD` items are broken into `US`/`AC` in
[`05-user-stories.md`](05-user-stories.md).

## Case Study Example

> Worked example for the Auth + CRUD Case Study. IDs are defined in
> [`traceability/requirements.yml`](traceability/requirements.yml).

### MVP goal

Prove the secure-access-plus-management loop: a user can log in, and an admin
can create a role and assign a task.

### Included in MVP

| PRD | Why it is in the MVP | Priority |
|-----|----------------------|----------|
| PRD-001 | Authentication is the gate for every other feature; highest risk | P0 |
| PRD-002 | Role/task management is the core value the team needs day one | P0 |

### Deferred (post-MVP)

| PRD | Why deferred |
|-----|--------------|
| — | No additional `PRD` items are defined for the Case Study; both ship in the MVP |

### Slicing notes

- `PRD-001` slices into the login story `US-001`.
- `PRD-002` slices into the role-creation + task-assignment story `US-002`.

### Exit criteria

- A user logs in successfully (`US-001` / `AC-001`) and an admin creates a role
  and assigns a task (`US-002` / `AC-002`), with both threads green in
  [`traceability/requirements.yml`](traceability/requirements.yml).

### Downstream hand-off

The included `PRD-001` and `PRD-002` are broken into `US-001`/`AC-001` and
`US-002`/`AC-002` in [`05-user-stories.md`](05-user-stories.md).
