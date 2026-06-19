# Codex / Tool-Agnostic Entrypoint

## How to use this project

This project is driven by the shared, **tool-agnostic** knowledge in `.ai/`.
That directory is the single source of truth. Always read these first:

- **Rules:** `.ai/rules/` — engineering, stack, and production constraints you must obey.
- **Skills:** `.ai/skills/` — repeatable lifecycle tasks, each with a `SKILL.md`.
- **Prompts:** `.ai/prompts/` — stage-by-stage starting prompts, numbered in lifecycle order.
- **Evals:** `.ai/evals/` — quality rubrics for scoring artifacts.
- **Agents:** `.ai/agents.md` — the 5 roles, what each owns, and their hand-offs.

A beginner-friendly primer on Rules, Skills, MCP, Prompts, and Evals lives in
`.ai/README.md`.

Drive the lifecycle by working through `.ai/prompts/01-discovery.md` →
`.ai/prompts/06-release.md`, using the matching Skill in `.ai/skills/` for each
stage, and recording every Traceable ID you create or update into
`docs/traceability/requirements.yml`.

## The 5 Agents

All agent roles are defined in a single discoverable location: `.ai/agents.md`.

| Agent | Documented in |
|-------|---------------|
| Business Analyst | `.ai/agents.md#business-analyst` |
| Product Manager | `.ai/agents.md#product-manager` |
| Architect | `.ai/agents.md#architect` |
| Implementer | `.ai/agents.md#implementer` |
| Reviewer/QA | `.ai/agents.md#reviewerqa` |

## Tool-specific notes

This is the **only** place tool-specific behavior is documented. Nothing
tool-specific belongs in `.ai/rules/`, `.ai/skills/`, or `.ai/prompts/`.

- **Codex (and other tool-agnostic agents):** Treat this `AGENTS.md` file as the
  default entrypoint many agents look for at the project root. On session start,
  load `.ai/rules/` as persistent context, then open the relevant
  `.ai/prompts/NN-*.md` for the current lifecycle stage.
- If your agent supports project-level instruction files, point it at `.ai/` as
  the shared knowledge base rather than duplicating content here.
