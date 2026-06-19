# AI Agentic Engineering Boilerplate

A downloadable, reusable, **tool-agnostic** project template for learning and
operationalizing **Agentic Engineering**. Copy this directory into a new project
and start driving an idea-to-production lifecycle with any AI coding agent
(Codex, Claude, Gemini, and similar).

This is **not** an application. It is a curated tree of Markdown, YAML,
configuration, and shell-script files (plus placeholder scaffold folders) that
teaches the building blocks of agentic engineering — **Rules, Skills, MCP,
Prompts, Evals, Agent Definitions, and Traceability** — and threads a single
**Case Study** (Authentication + CRUD for User, Role, and Task assignment)
through every template and example.

> Every cross-reference in this package uses **repository-relative paths** so the
> package stays portable and validatable. There is no dependency on any hosted
> service to read these files.

---

## Directory Layout

```text
.
├── README.md                          # This file: layout + reuse steps
├── AGENTS.md                          # Tool-agnostic entrypoint (Codex et al.)
├── CLAUDE.md                          # Claude entrypoint
├── GEMINI.md                          # Gemini entrypoint
│
├── .ai/                               # Tool-agnostic source of truth
│   ├── README.md                      # Agentic-concepts primer (Rules/Skills/MCP/Prompts/Evals)
│   ├── agents.md                      # The 5 Agent Definitions, single location
│   ├── rules/                         # Persistent constraints agents must obey
│   │   ├── engineering-principles.md  # Tool-agnostic principles
│   │   ├── springboot-rules.md        # Backend stack rules
│   │   ├── angular-rules.md           # Frontend stack rules
│   │   ├── postgresql-rules.md        # Database rules
│   │   └── production-rules.md        # Production standards
│   ├── skills/                        # Repeatable capability packages
│   │   ├── prd-generator/SKILL.md
│   │   ├── mvp-breakdown/SKILL.md
│   │   ├── technical-design/SKILL.md
│   │   ├── db-review/SKILL.md
│   │   ├── feature-implementation/SKILL.md
│   │   ├── code-review/SKILL.md
│   │   └── production-readiness/SKILL.md
│   ├── prompts/                       # Stage-ordered prompt templates
│   │   ├── 01-discovery.md
│   │   ├── 02-prd.md
│   │   ├── 03-technical-design.md
│   │   ├── 04-implementation.md
│   │   ├── 05-review.md
│   │   └── 06-release.md
│   └── evals/                         # Scoring rubrics
│       ├── requirement-quality-rubric.md
│       ├── technical-design-rubric.md
│       ├── code-review-rubric.md
│       └── production-readiness-rubric.md
│
├── docs/                              # Lifecycle documents (each: Template + Case Study Example)
│   ├── 00-project-brief.md
│   ├── 01-business-analysis.md
│   ├── 02-prd.md
│   ├── 03-mvp-scope.md
│   ├── 04-domain-model.md
│   ├── 05-user-stories.md
│   ├── 06-nfr.md
│   ├── 07-architecture.md
│   ├── 08-api-contract.md
│   ├── 09-db-design.md
│   ├── 10-implementation-plan.md
│   ├── 11-test-plan.md
│   ├── 12-production-readiness.md
│   ├── adr/                           # Architecture Decision Records
│   │   ├── ADR-000-template.md        # Copy-to-create template
│   │   ├── ADR-001-auth-strategy.md   # Case Study ADR
│   │   └── ADR-002-multitenancy-strategy.md
│   └── traceability/                  # Traceability System artifacts
│       ├── requirements.yml           # Machine-readable links
│       └── traceability-matrix.md     # Human-readable end-to-end table
│
├── backend/
│   └── springboot-app/                # Placeholder scaffold (README guidance only)
├── frontend/
│   └── angular-app/                   # Placeholder scaffold (README guidance only)
├── infra/
│   ├── docker/                        # Placeholder scaffold
│   ├── ci/                            # Placeholder scaffold
│   └── k8s/                           # Placeholder scaffold
│
└── scripts/                           # Validation scripts
    ├── validate-traceability.sh
    ├── run-all-tests.sh
    └── production-check.sh
```

> Some directories currently hold a `.gitkeep` placeholder. Those anchors keep
> otherwise-empty folders tracked in version control and are replaced by real
> content as each lifecycle stage is filled in.

---

## The Five Conceptual Layers

| Layer | Location | Purpose |
|-------|----------|---------|
| **Tool layer** (tool-specific) | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` | Bootstrap any agent into the shared knowledge layer |
| **Knowledge layer** (tool-agnostic) | `.ai/` | Rules, Skills, Prompts, Evals, Agent Definitions — the single source of truth |
| **Lifecycle layer** | `docs/00`–`docs/12`, `docs/adr/` | One document per lifecycle stage, each with a blank Template + a Case Study Example |
| **Traceability layer** | `docs/traceability/` | `requirements.yml` (machine-readable) + `traceability-matrix.md` (human-readable) |
| **Enforcement layer** | `scripts/` | Mechanically check traceability, run tests, and verify production readiness |

The single source of truth is `.ai/`. Tool-specific quirks live **only** in the
three Agent Entrypoint files.

---

## How a Consumer Reuses This Boilerplate

Follow these steps in order. All paths are relative to the boilerplate root.

1. **Copy the package.** Copy this entire directory tree into your new project in
   one operation. No external setup is required to read it.

2. **Pick your agent entrypoint.** Read the entrypoint that matches your AI
   coding tool — `AGENTS.md` (Codex and tool-agnostic agents), `CLAUDE.md`, or
   `GEMINI.md`. Each one points you to the shared knowledge in `.ai/`.

3. **Learn the concepts.** Read `.ai/README.md` for a beginner-friendly primer on
   Rules, Skills, MCP, Prompts, and Evals, and how each concept maps to a
   directory.

4. **Understand the roles.** Read `.ai/agents.md` to see the 5 Agent Definitions
   (Business Analyst, Product Manager, Architect, Implementer, Reviewer/QA), what
   each owns, and how work hands off between them.

5. **Adopt the rules.** Review `.ai/rules/`. Keep `.ai/rules/engineering-principles.md`,
   and adjust the stack files (`.ai/rules/springboot-rules.md`,
   `.ai/rules/angular-rules.md`, `.ai/rules/postgresql-rules.md`,
   `.ai/rules/production-rules.md`) to match your technology. If you use a
   different backend, follow the "swap this file" procedure in
   `.ai/rules/springboot-rules.md`.

6. **Drive the lifecycle stage by stage.** Start from `.ai/prompts/01-discovery.md`
   and proceed through `02`–`06`. Each prompt names its inputs, its output
   artifacts, and the Traceable ID types it produces, and instructs the agent to
   record those IDs into `docs/traceability/requirements.yml`. Use the matching
   Skill in `.ai/skills/` for each repeatable task.

7. **Fill the documents.** For each stage, copy the blank **Template** section of
   the relevant `docs/NN-*.md` file into your working area and fill it in. The
   **Case Study Example** section in the same file shows a worked example you can
   refer to without deleting it.

8. **Record decisions.** Copy `docs/adr/ADR-000-template.md` to create a new
   Architecture Decision Record whenever you make a significant decision.

9. **Score quality.** Use the rubrics in `.ai/evals/` to score artifacts at each
   stage.

10. **Validate.** Run the scripts in `scripts/` to check your work:
    - `scripts/validate-traceability.sh` — verifies every Business Requirement
      reaches a test, and that all references and links are consistent.
    - `scripts/run-all-tests.sh` — runs the test suites.
    - `scripts/production-check.sh` — verifies production readiness.

---

## The Traceable ID Scheme (at a glance)

Every artifact carries a **Traceable ID** of the form `PREFIX-NNN` (a defined
uppercase prefix, a hyphen, and a zero-padded three-digit number). The 12
prefixes flow from business need to observability:

`BR` → `PRD` → `US` / `AC` / `NFR` → `ADR` / `API` / `DB` → `BE` / `FE` → `QA` → `OBS`

The full scheme, ownership, and lifecycle mapping are documented in
`docs/traceability/` and summarized in `.ai/agents.md`.

---

## Scaffold Folders

`backend/`, `frontend/`, and `infra/` ship as **placeholder scaffolds** with
README guidance only — no application source code. Each folder's README explains
its purpose and what you place there.
