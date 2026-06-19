# Design Document

## Overview

This document designs the **AI Agentic Engineering Boilerplate**: a downloadable, reusable, tool-agnostic project template that teaches and operationalizes agentic engineering. The deliverable is not an application — it is a curated tree of Markdown, YAML, configuration, and shell-script files (plus placeholder scaffold folders) that a Consumer copies into a new project and immediately uses with any AI coding agent (Codex, Claude, Gemini, and similar).

The design satisfies three intertwined goals from the requirements:

1. **Teach** the building blocks of agentic engineering — Rules, Skills, MCP, Prompts, Evals, Agent Definitions — with beginner-friendly explanations (Indonesian where it aids understanding, English for all structural names). *(Requirements 12, 2, 3, 4, 5, 6)*
2. **Operationalize** an idea-to-production lifecycle where every artifact carries a **Traceable ID** and a **traceability system** links business needs down to tests and observability. *(Requirements 7, 8, 10, 11)*
3. **Demonstrate** the whole thing with one threaded **Case Study** — Authentication + CRUD for User, Role, and Task assignment — that produces at least one ID per prefix and links end-to-end. *(Requirement 16)*

The single most important engineering surface in this otherwise document-heavy deliverable is the **Traceability System**: the ID scheme, the machine-readable `requirements.yml`, the human-readable `traceability-matrix.md`, and the validation scripts that enforce invariants over them. That subsystem contains real, testable logic and is where the Correctness Properties of this design concentrate. *(Requirements 10, 11, 15)*

### Design Principles

- **Single source of truth**: tool-agnostic knowledge lives once under `.ai/`; tool-specific quirks live only in the three Agent_Entrypoint files. *(Requirement 2)*
- **Repository-relative references**: every cross-file link is a repo-relative path so the package stays portable and validatable. *(Requirements 1.4, 1.5)*
- **Template + Example separation**: every lifecycle document ships a blank reusable template AND a separate Case Study example, so reuse never requires deleting example prose. *(Requirements 7.2, 16.5, 16.6)*
- **Verifiable constraints**: rules and acceptance criteria are phrased as checkable statements, not preferences. *(Requirements 3.5, 13.4)*
- **Traceability by construction**: IDs are assigned at the stage that owns them and linked upstream/downstream so gaps are mechanically detectable. *(Requirements 10, 11)*

---

## Architecture

### Deliverable Directory Tree

The Boilerplate is a single root directory a Consumer copies in one operation. *(Requirement 1.1)* The tree matches the confirmed reference structure exactly:

```text
ai-agentic-boilerplate/
├── README.md                          # Root guide: layout + reuse steps (Req 1.3)
├── AGENTS.md                          # Tool-agnostic entrypoint (Codex et al.) (Req 2.1)
├── CLAUDE.md                          # Claude entrypoint (Req 2.1)
├── GEMINI.md                          # Gemini entrypoint (Req 2.1)
│
├── .ai/                               # AI_Directory — tool-agnostic source of truth
│   ├── README.md                      # Agentic-concepts primer (Rules/Skills/MCP/
│   │                                  #   Prompts/Evals) + agentic-concepts mapping (Req 12)
│   ├── agents.md                      # The 5 Agent_Definitions, single location (Req 9.4)
│   ├── rules/                         # Persistent constraints (Req 3)
│   │   ├── engineering-principles.md  # Tool-agnostic principles (Req 3.2)
│   │   ├── springboot-rules.md        # Backend stack rules (Req 3.3, Req 13)
│   │   ├── angular-rules.md           # Frontend stack rules (Req 3.1)
│   │   ├── postgresql-rules.md        # Database rules (Req 3.1)
│   │   └── production-rules.md        # Production standards (Req 3.1)
│   ├── skills/                        # Repeatable capability packages (Req 4)
│   │   ├── prd-generator/SKILL.md
│   │   ├── mvp-breakdown/SKILL.md
│   │   ├── technical-design/SKILL.md
│   │   ├── db-review/SKILL.md
│   │   ├── feature-implementation/SKILL.md
│   │   ├── code-review/SKILL.md
│   │   └── production-readiness/SKILL.md
│   ├── prompts/                       # Stage-ordered prompt templates (Req 5)
│   │   ├── 01-discovery.md
│   │   ├── 02-prd.md
│   │   ├── 03-technical-design.md
│   │   ├── 04-implementation.md
│   │   ├── 05-review.md
│   │   └── 06-release.md
│   └── evals/                         # Scoring rubrics (Req 6)
│       ├── requirement-quality-rubric.md
│       ├── technical-design-rubric.md
│       ├── code-review-rubric.md
│       └── production-readiness-rubric.md
│
├── docs/                              # Docs_Structure — lifecycle documents (Req 7)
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
│   ├── adr/                           # Architecture Decision Records (Req 8)
│   │   ├── ADR-000-template.md        # Copy-to-create template (Req 8.4)
│   │   ├── ADR-001-auth-strategy.md   # Case Study ADR (Req 8.1, 16.4)
│   │   └── ADR-002-multitenancy-strategy.md
│   └── traceability/                  # Traceability_System artifacts (Req 11)
│       ├── requirements.yml           # Machine-readable links (Req 11.1, 11.2)
│       └── traceability-matrix.md     # Human-readable end-to-end table (Req 11.3)
│
├── backend/
│   └── springboot-app/
│       └── README.md                  # Placeholder scaffold (Req 14.1, 14.3)
├── frontend/
│   └── angular-app/
│       └── README.md                  # Placeholder scaffold (Req 14.1, 14.3)
├── infra/
│   ├── docker/README.md               # (Req 14.2, 14.3)
│   ├── ci/README.md
│   └── k8s/README.md
│
└── scripts/                           # Validation_Scripts (Req 15)
    ├── validate-traceability.sh
    ├── run-all-tests.sh
    └── production-check.sh
```

### Layered Conceptual Architecture

The Boilerplate organizes its content into five conceptual layers. Agents read top-down; traceability flows top-down then back up.

```mermaid
graph TD
    subgraph Entrypoints["Tool Layer (tool-specific)"]
        A1[AGENTS.md]
        A2[CLAUDE.md]
        A3[GEMINI.md]
    end

    subgraph Knowledge[".ai/ — Knowledge Layer (tool-agnostic)"]
        R[rules/]
        S[skills/]
        P[prompts/]
        E[evals/]
        AG[agents.md]
        PR[README.md primer]
    end

    subgraph Lifecycle["docs/ — Lifecycle Layer"]
        D0[00..12 documents]
        ADR[adr/]
    end

    subgraph Trace["docs/traceability/ — Traceability Layer"]
        YML[requirements.yml]
        MX[traceability-matrix.md]
    end

    subgraph Enforce["scripts/ — Enforcement Layer"]
        V1[validate-traceability.sh]
        V2[run-all-tests.sh]
        V3[production-check.sh]
    end

    A1 --> Knowledge
    A2 --> Knowledge
    A3 --> Knowledge
    AG -. drives .-> Lifecycle
    P -. drives .-> Lifecycle
    S -. produce .-> D0
    D0 --> YML
    ADR --> YML
    YML --> MX
    V1 --> YML
    V1 --> MX
    R -. constrain .-> S
    E -. score .-> D0
```

### Lifecycle → Stage → Agent → Document → Prompt → Skill → Eval Mapping

This mapping is the backbone connecting every directory. It is documented in `docs/` and in `.ai/agents.md`. *(Requirements 4.5, 5.4, 7.4, 9.3)*

| Stage | Lifecycle Doc(s) | Owning Agent | Prompt | Skill | Eval | Owns ID Types |
|-------|------------------|--------------|--------|-------|------|---------------|
| Discovery | `00-project-brief`, `01-business-analysis` | Business Analyst | `01-discovery.md` | — | `requirement-quality-rubric` | `BR` |
| Product Definition | `02-prd`, `03-mvp-scope`, `05-user-stories`, `06-nfr` | Product Manager | `02-prd.md` | `prd-generator`, `mvp-breakdown` | `requirement-quality-rubric` | `PRD`, `US`, `AC`, `NFR` |
| Design | `04-domain-model`, `07-architecture`, `08-api-contract`, `09-db-design`, `adr/` | Architect | `03-technical-design.md` | `technical-design`, `db-review` | `technical-design-rubric` | `ADR`, `API`, `DB` |
| Implementation | `10-implementation-plan` | Implementer | `04-implementation.md` | `feature-implementation` | — | `BE`, `FE` |
| Review/QA | `11-test-plan` | Reviewer/QA | `05-review.md` | `code-review` | `code-review-rubric` | `QA` |
| Release | `12-production-readiness` | Reviewer/QA | `06-release.md` | `production-readiness` | `production-readiness-rubric` | `OBS` |

---

## Components and Interfaces

### Component 1: Agent Entrypoints (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`)

**Responsibility**: Bootstrap any AI agent into the shared knowledge layer. *(Requirement 2)*

Each entrypoint follows an identical skeleton so the three stay in sync, differing only in a tool-specific section:

```markdown
# <Tool> Entrypoint

## How to use this project
This project is driven by the shared, tool-agnostic knowledge in `.ai/`.
Always read these first:
- Rules:   `.ai/rules/`      (engineering, stack, production constraints)
- Skills:  `.ai/skills/`     (repeatable lifecycle tasks)
- Prompts: `.ai/prompts/`    (stage-by-stage starting prompts)
- Evals:   `.ai/evals/`      (quality rubrics)
- Agents:  `.ai/agents.md`   (the 5 roles and their hand-offs)

## The 5 Agents          # Req 2.5 — lists all agents + where documented
| Agent | Documented in |
| Business Analyst | `.ai/agents.md#business-analyst` |
| ... | ... |

## Tool-specific notes    # ONLY place tool-specific behavior lives (Req 2.4)
<Codex / Claude / Gemini specific invocation details>
```

**Interface contract**:
- MUST reference `.ai/rules/`, `.ai/skills/`, `.ai/prompts/` as the single source of truth *(Req 2.2)*.
- MUST list all 5 Agent_Definitions and where each is documented *(Req 2.5)*.
- MUST confine tool-specific behavior to the "Tool-specific notes" section *(Req 2.4)*; nothing tool-specific leaks into `.ai/` *(Req 2.3)*.

### Component 2: Rules (`.ai/rules/`)

**Responsibility**: Persistent constraints agents must obey. *(Requirement 3)*

Each rule file shares a header contract:

```markdown
# <Rule Name>
## Scope            # what this rule governs
## Lifecycle stages # which stages it applies to (Req 3.4)
## Constraints      # each phrased as a verifiable statement (Req 3.5)
- [ ] Constraint phrased so compliance can be checked
```

- `engineering-principles.md` — tool-agnostic principles for every stack *(Req 3.2)*.
- `springboot-rules.md` — layered architecture, dependency injection, Spring Data JPA, Bean Validation, configuration management; references `postgresql-rules.md`; includes a documented "swap this file" procedure for other stacks *(Req 13.1–13.4)*.
- `angular-rules.md`, `postgresql-rules.md`, `production-rules.md` — stack/production constraints *(Req 3.1)*.

### Component 3: Skills (`.ai/skills/{name}/SKILL.md`)

**Responsibility**: Self-contained, repeatable capability packages. *(Requirement 4)*

`SKILL.md` interface (every skill, identical headings):

```markdown
# Skill: <name>
## Purpose                 # what repeatable task this performs (Req 4.3)
## Inputs                  # required input artifacts (Req 4.3)
## Outputs                 # produced artifacts (Req 4.3)
## Traceable IDs
- Consumes: [<upstream ID types>]   # (Req 4.3)
- Produces: [<downstream ID types>] # (Req 4.3)
## Lifecycle stage         # stage the output artifact belongs to (Req 4.5)
## Linked Prompt           # path to .ai/prompts/NN-*.md (Req 4.4)
## Linked Eval             # path to .ai/evals/*-rubric.md (Req 4.4)
## Procedure               # numbered step-by-step (Req 4.3)
1. ...
```

The seven skills and their ID flow:

| Skill | Consumes | Produces | Linked Prompt | Linked Eval |
|-------|----------|----------|---------------|-------------|
| `prd-generator` | `BR` | `PRD` | `02-prd.md` | `requirement-quality-rubric` |
| `mvp-breakdown` | `PRD` | `US`, `AC` | `02-prd.md` | `requirement-quality-rubric` |
| `technical-design` | `US`, `AC`, `NFR` | `ADR`, `API` | `03-technical-design.md` | `technical-design-rubric` |
| `db-review` | `API`, `US` | `DB` | `03-technical-design.md` | `technical-design-rubric` |
| `feature-implementation` | `API`, `DB`, `US` | `BE`, `FE` | `04-implementation.md` | `code-review-rubric` |
| `code-review` | `BE`, `FE` | `QA` | `05-review.md` | `code-review-rubric` |
| `production-readiness` | `QA`, `NFR` | `OBS` | `06-release.md` | `production-readiness-rubric` |

### Component 4: Prompts (`.ai/prompts/`)

**Responsibility**: Stage-ordered starting prompts. *(Requirement 5)*

Numeric prefixes reflect lifecycle order *(Req 5.4)*. Each prompt file:

```markdown
# Prompt: <NN stage name>
## Lifecycle stage     # (Req 5.2)
## Inputs              # expected inputs (Req 5.2)
## Output artifacts    # with Traceable_ID types (Req 5.2)
## Instructions
- ... perform the stage ...
- Record the Traceable_IDs of every artifact you create or update,
  and add the links to docs/traceability/requirements.yml. (Req 5.3)
```

### Component 5: Evals (`.ai/evals/`)

**Responsibility**: Score artifact quality. *(Requirement 6)*

Each rubric:

```markdown
# Eval: <name>
## Scores artifact type   # which document/artifact (Req 6.3)
## Scores Traceable_ID types  # (Req 6.3)
## Scoring scale          # e.g. 0-4 defined levels (Req 6.2)
## Criteria               # named criteria (Req 6.2)
| Criterion | 0 | 1 | 2 | 3 | 4 |
```

`requirement-quality-rubric.md` additionally includes EARS-pattern-compliance and testability criteria *(Req 6.4)*.

### Component 6: Agent Definitions (`.ai/agents.md`)

**Responsibility**: One discoverable location documenting all 5 agents. *(Requirement 9)*

```markdown
# Agent Definitions
## Lifecycle → Agent map   # (Req 9.3)
## Business Analyst
- Purpose / Inputs / Outputs / Owned ID types / Hand-off to next agent  (Req 9.2)
## Product Manager
## Architect
## Implementer
## Reviewer/QA
## Shared-artifact ownership  # who owns vs reviews (Req 9.5)
```

The 5 agents:

| Agent | Purpose | Inputs | Outputs | Owns IDs | Hands off to |
|-------|---------|--------|---------|----------|--------------|
| Business Analyst | Turn raw idea into business requirements | project brief, stakeholder input | `01-business-analysis.md` | `BR` | Product Manager |
| Product Manager | Define product scope, stories, NFRs | `BR` | `02-prd`, `03-mvp-scope`, `05-user-stories`, `06-nfr` | `PRD`, `US`, `AC`, `NFR` | Architect |
| Architect | Design system, data, APIs, decisions | `US`, `AC`, `NFR` | `04-domain-model`, `07-architecture`, `08-api-contract`, `09-db-design`, ADRs | `ADR`, `API`, `DB` | Implementer |
| Implementer | Plan and build backend/frontend | `API`, `DB`, `US` | `10-implementation-plan` | `BE`, `FE` | Reviewer/QA |
| Reviewer/QA | Verify quality, tests, readiness | `BE`, `FE`, `NFR` | `11-test-plan`, `12-production-readiness` | `QA`, `OBS` | (release) |

Shared artifacts (e.g. `08-api-contract.md` produced by Architect, consumed/reviewed by Implementer) state owner vs reviewer explicitly *(Req 9.5)*.

### Component 7: Lifecycle Documents (`docs/00..12`)

**Responsibility**: One document per lifecycle stage, each with a blank template + Case Study example. *(Requirement 7)*

Universal document contract — every `docs/NN-*.md` contains:

```markdown
# <NN — Document Title>
## Purpose
## Owned Traceable_ID types     # (Req 7.3)
## Referenced Traceable_ID types # (Req 7.3)
## Lifecycle stage              # maps stage→doc (Req 7.4)

## Template                     # blank, reusable (Req 7.2, 16.6)
<copy-ready blank structure>

## Case Study Example           # separate from template (Req 7.2, 16.5)
<Auth + CRUD worked example>
```

Concrete per-document section outlines are specified in the Data Models section.

### Component 8: Validation Scripts (`scripts/`)

**Responsibility**: Mechanically enforce Boilerplate invariants. *(Requirement 15)*

Interface (all scripts): POSIX shell, header comment block describing purpose + usage *(Req 15.5)*, deterministic exit codes, one definitive outcome line.

| Script | Reads | Success (exit 0) | Failure (exit non-zero) |
|--------|-------|------------------|-------------------------|
| `validate-traceability.sh` | `requirements.yml`, `traceability-matrix.md`, file tree | "no gaps detected" | lists each gap; "gaps detected" |
| `run-all-tests.sh` | repo test entrypoints (placeholder-aware) | all suites pass | non-zero, lists failures |
| `production-check.sh` | `12-production-readiness.md`, `production-rules.md`, `OBS` links | "production checks passed" | lists unmet checks |

---

## Data Models

### Traceable ID Scheme

**Format**: `PREFIX-NNN` — an uppercase prefix, a hyphen, and a zero-padded three-digit decimal number (`001`–`999`). *(Requirement 10.2)*

Formally, a valid ID matches the regular expression:

```text
^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$
```

The 12 prefixes, their meaning, owning agent, and originating lifecycle stage *(Requirement 10.1, 10.3)*:

| Prefix | Meaning | Owning Agent | Originating Stage | Typical Upstream | Typical Downstream |
|--------|---------|--------------|-------------------|------------------|--------------------|
| `BR` | Business Requirement | Business Analyst | Discovery | (root) | `PRD` |
| `PRD` | Product Requirement | Product Manager | Product Definition | `BR` | `US`, `NFR` |
| `US` | User Story | Product Manager | Product Definition | `PRD` | `AC`, `API`, `BE`, `FE` |
| `AC` | Acceptance Criteria | Product Manager | Product Definition | `US` | `QA` |
| `NFR` | Non-functional Requirement | Product Manager | Product Definition | `PRD` | `ADR`, `OBS`, `QA` |
| `ADR` | Architecture Decision Record | Architect | Design | `NFR`, `US` | `API`, `DB`, `BE` |
| `API` | API Contract | Architect | Design | `US`, `ADR` | `BE`, `FE`, `QA` |
| `DB` | Database Change | Architect | Design | `US`, `ADR` | `BE`, `QA` |
| `BE` | Backend Task | Implementer | Implementation | `API`, `DB`, `US` | `QA` |
| `FE` | Frontend Task | Implementer | Implementation | `API`, `US` | `QA` |
| `QA` | Test Case | Reviewer/QA | Review | `AC`, `BE`, `FE`, `API`, `DB` | `OBS` |
| `OBS` | Monitoring/Observability | Reviewer/QA | Release | `NFR`, `QA` | (leaf) |

**ID linkage semantics**: IDs form a directed acyclic graph flowing from `BR` (root) toward `OBS`/`QA` (leaves). "Upstream" = the requirement(s) an artifact derives from; "downstream" = the artifacts derived from it. The validation invariant of interest is **reachability**: every `BR` must reach at least one `QA` by following downstream links. *(Requirement 11.4)*

### `requirements.yml` Schema

Machine-readable, valid YAML *(Requirements 11.2, 11.5)*. Each entry keys on the Traceable_ID and records metadata plus upstream/downstream links.

```yaml
# docs/traceability/requirements.yml
version: 1
ids:
  BR-001:
    title: "Users must access the system securely"
    type: BR
    stage: discovery
    owner: business-analyst
    source: docs/01-business-analysis.md      # repo-relative (Req 1.4)
    upstream: []
    downstream: [PRD-001]
  PRD-001:
    title: "Authentication & authorization product scope"
    type: PRD
    stage: product-definition
    owner: product-manager
    source: docs/02-prd.md
    upstream: [BR-001]
    downstream: [US-001, NFR-001]
  US-001:
    title: "As a user, I can log in with email and password"
    type: US
    stage: product-definition
    owner: product-manager
    source: docs/05-user-stories.md
    upstream: [PRD-001]
    downstream: [AC-001, API-001, BE-001, FE-001]
  AC-001:
    title: "Valid credentials return a session token; invalid are rejected"
    type: AC
    stage: product-definition
    owner: product-manager
    source: docs/05-user-stories.md
    upstream: [US-001]
    downstream: [QA-001]
  # ... NFR-001, ADR-001, API-001, DB-001, BE-001, FE-001, QA-001, OBS-001 ...
```

**Schema rules** (enforced by `validate-traceability.sh`):
- Every key MUST match the ID regex. *(Req 10.2)*
- `type` MUST equal the key's prefix.
- `upstream`/`downstream` MUST be lists of IDs that also exist as keys (referential integrity).
- `source` MUST be a repo-relative path to an existing file. *(Req 1.4, 1.5)*
- The reverse-link must be consistent: if `X.downstream` contains `Y`, then `Y.upstream` should contain `X`.

### `traceability-matrix.md` Structure

Human-readable end-to-end table for the Case Study, presenting links from `BR` through `OBS`. *(Requirement 11.3)*

```markdown
# Traceability Matrix — Case Study (Auth + CRUD)

| BR | PRD | US | AC | NFR | ADR | API | DB | BE | FE | QA | OBS |
|----|-----|----|----|-----|-----|-----|----|----|----|----|----|
| BR-001 | PRD-001 | US-001 | AC-001 | NFR-001 | ADR-001 | API-001 | DB-001 | BE-001 | FE-001 | QA-001 | OBS-001 |
| BR-002 | PRD-002 | US-002 | AC-002 | NFR-002 | ADR-002 | API-002 | DB-002 | BE-002 | FE-002 | QA-002 | OBS-002 |
```

Every ID appearing in the matrix MUST exist as a key in `requirements.yml` (consistency invariant). *(Req 11.3, design property below)*

### Lifecycle Document Section Outlines

Each document carries the universal contract (Purpose / Owned IDs / Referenced IDs / Lifecycle stage / **Template** / **Case Study Example**). The stage-specific body of the Template (and mirrored Example) is:

**`02-prd.md` (PRD)** — owns `PRD`:
- Problem statement & goals
- Target users & personas
- In-scope / out-of-scope
- Product requirements list (each `PRD-NNN`, linked upstream to `BR`)
- Success metrics
- Open questions

**`05-user-stories.md`** — owns `US`, `AC`:
- Story list: `US-NNN` "As a … I want … so that …"
- Acceptance criteria per story in EARS form (`AC-NNN`, linked to its `US`)
- Story → PRD linkage column

**`06-nfr.md` (NFR)** — owns `NFR`:
- Categories: performance, security, scalability, availability, observability
- Each NFR as `NFR-NNN` with a measurable target and linked `PRD`

**`07-architecture.md`** — references `ADR`, `API`, `DB`:
- Context & constraints
- Component diagram (Mermaid)
- Technology choices (linked to ADRs)
- Cross-cutting concerns (security, observability → `NFR`)

**`08-api-contract.md`** — owns `API`:
- Endpoint table: `API-NNN`, method, path, request, response, status codes
- Auth requirements per endpoint
- Linkage to `US` and `DB`

**`09-db-design.md`** — owns `DB`:
- Entity list & ER diagram (Mermaid)
- Per-table change `DB-NNN`: columns, types, constraints, indexes
- Migration notes; linkage to `API`/`US`

**`10-implementation-plan.md`** — owns `BE`, `FE`:
- Backend task list `BE-NNN` (linked to `API`/`DB`)
- Frontend task list `FE-NNN` (linked to `API`/`US`)
- Sequencing & dependencies

**`11-test-plan.md`** — owns `QA`:
- Test case list `QA-NNN`, type (unit/integration/e2e/property), linked `AC`/`BE`/`FE`
- Coverage map: each `AC` → ≥1 `QA`

**`12-production-readiness.md`** — owns `OBS`:
- Readiness checklist (linked to `production-rules.md`)
- Observability signals `OBS-NNN` (metrics, logs, traces, alerts), linked to `NFR`/`QA`

**ADR template (`adr/ADR-000-template.md`)** — copy-to-create *(Req 8.2, 8.4)*:
```markdown
# ADR-NNN: <Title>
## Status        # proposed | accepted | superseded
## Context
## Decision
## Consequences
## Related Traceable_IDs   # upstream NFR/US, downstream API/DB/BE
```

### Case Study ID Set (≥ one per prefix)

The threaded Auth + CRUD example produces at least one ID for every prefix *(Requirement 16.2)*, linked end-to-end:

| ID | Meaning |
|----|---------|
| `BR-001` | Users must access the system securely |
| `PRD-001` | Authentication & authorization product scope |
| `US-001` | User can log in with email and password |
| `AC-001` | Valid credentials issue a token; invalid rejected |
| `NFR-001` | Auth response < 300 ms p95; passwords hashed (bcrypt) |
| `ADR-001` | Auth strategy decision (JWT session tokens) |
| `API-001` | `POST /auth/login` |
| `DB-001` | `users` table |
| `BE-001` | Implement login endpoint & token service |
| `FE-001` | Build login form & session handling |
| `QA-001` | Test login success/failure paths |
| `OBS-001` | Login success/failure rate metric + alert |

A second thread (`*-002`, the Role/Task CRUD + multitenancy via `ADR-002`) provides coverage breadth and demonstrates multiple rows in the matrix.

### Agentic Concepts Primer (`.ai/README.md`)

**Responsibility**: Beginner-friendly conceptual explanations. *(Requirement 12)* Lives at `.ai/README.md` so it sits at the entrance to the knowledge layer. Structure:

```markdown
# Memahami Agentic Engineering (Agentic Concepts Primer)
## Rules — apa itu, kapan dipakai, contoh   → maps to .ai/rules/   (Req 12.1, 12.5)
## Skills — ...                              → maps to .ai/skills/
## MCP (Model Context Protocol) — apa itu,
   bagaimana agent memakai MCP untuk akses
   konteks/tool eksternal                    (Req 12.4)
## Prompts — ...                             → maps to .ai/prompts/
## Evals — ...                               → maps to .ai/evals/
## Concept → Directory map (table)           (Req 12.5)
```

Explanatory prose is in Indonesian where it aids understanding; all directory names, file names, and IDs remain English. *(Requirements 12.2, 12.3)*


---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Although most of this Boilerplate is documentation (validated by structural/smoke checks), the **Traceability System** — the ID scheme, `requirements.yml`, `traceability-matrix.md`, and `validate-traceability.sh` — contains real algorithmic logic over a graph of IDs. That logic is where property-based testing applies. The properties below are written against a small parsing/validation library (the logic layer of `validate-traceability.sh`) so they can be exercised over hundreds of generated ID graphs.

### Property 1: ID format validity and round-trip

*For any* prefix drawn from the 12 defined prefixes and any integer `n` in `0..999`, formatting it as `PREFIX-NNN` (zero-padded to three digits) produces a string the ID validator accepts, and parsing that string returns the original prefix and number. Conversely, *for any* string that does not match `^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$`, the validator rejects it.

**Validates: Requirements 10.2**

### Property 2: Traceability referential integrity and reverse-link consistency

*For any* generated set of traceability entries, the validator accepts the set if and only if (a) every ID listed in any `upstream` or `downstream` list also exists as a key in the set, and (b) links are bidirectionally consistent — whenever `X.downstream` contains `Y`, `Y.upstream` contains `X` (and vice versa).

**Validates: Requirements 11.2**

### Property 3: Business-requirement-to-test reachability

*For any* generated traceability ID graph (a DAG of IDs with downstream links), the set of gaps the validator reports equals exactly the set of `BR` IDs from which no `QA` ID is reachable by following downstream links. Equivalently, the validator reports no gap for a `BR` if and only if at least one `QA` is downstream-reachable from it.

**Validates: Requirements 11.4, 15.2, 16.3**

### Property 4: Matrix/YAML consistency

*For any* generated pair of (set of IDs appearing in `traceability-matrix.md`, set of keys in `requirements.yml`), the validator flags exactly those matrix IDs that are absent from the YAML key set, and accepts if and only if every matrix ID exists as a YAML key.

**Validates: Requirements 11.3, 16.3**

### Property 5: No broken file references

*For any* generated set of file references extracted from the Boilerplate, the validator reports a reference as broken if and only if it is not repository-relative (it is absolute or carries a URL scheme) or it points to a path that does not exist within the package. A reference that is both repo-relative and resolves to an existing path is never reported.

**Validates: Requirements 1.4, 1.5**

### Property 6: Validator definitive-outcome contract

*For any* generated traceability model, running the validation logic yields **exactly one** definitive outcome: either (exit code 0 **and** the outcome line "no gaps detected" **and** the gap list is empty) when no gaps exist, or (a non-zero exit code **and** the outcome line "gaps detected" **and** a non-empty list enumerating each gap) when at least one gap exists. The two outcomes are mutually exclusive and exhaustive, and the chosen outcome matches whether gaps actually exist.

**Validates: Requirements 10.4, 15.2, 15.3, 15.4, 15.6**

### Property 7: Every lifecycle document has a distinct template and example

*For any* lifecycle document among `docs/00..12`, parsing it yields a non-empty "Template" section and a separate, non-empty "Case Study Example" section, and the two sections are distinct (neither is contained within the other).

**Validates: Requirements 7.2, 16.5, 16.6**

### Property 8: Case Study covers all 12 prefixes

*For any* extraction of the Case Study Traceable_IDs from `requirements.yml`, the set of prefixes present is a superset of the 12 defined prefixes — i.e., at least one example ID exists for every prefix `BR, PRD, US, AC, NFR, ADR, API, DB, BE, FE, QA, OBS`.

**Validates: Requirements 16.2**

### Property 9: requirements.yml serialization round-trip

*For any* valid in-memory traceability model, emitting it to YAML and parsing it back yields an equivalent model (same IDs, metadata, and upstream/downstream links), and the emitted text is valid, parseable YAML.

**Validates: Requirements 11.5**

---

## Error Handling

Because the deliverable is a document package plus shell validators, "errors" are primarily **non-compliance conditions** detected by the validation layer. The handling strategy is to detect, report precisely, and exit deterministically — never to silently pass.

| Condition | Detected by | Handling | Outcome |
|-----------|-------------|----------|---------|
| Malformed Traceable_ID | ID format validator (`validate-traceability.sh`) | List each offending ID with its source file | non-zero exit; "gaps detected" |
| Dangling link (upstream/downstream ID not a key) | Referential-integrity check | List the dangling link and the entry that holds it | non-zero exit |
| Reverse-link inconsistency | Consistency check | Report the asymmetric pair | non-zero exit |
| `BR` with no reachable `QA` | Reachability check | List the `BR` ID and where its chain breaks | non-zero exit; reported as a gap (Req 11.4) |
| Matrix ID absent from `requirements.yml` | Matrix/YAML consistency check | List the orphaned matrix ID | non-zero exit |
| Broken/absolute file reference | Reference resolver | List the reference, its source, and reason (absolute vs missing) | non-zero exit (Req 1.5) |
| Invalid YAML in `requirements.yml` | YAML parser | Report parser error with line/column | non-zero exit; abort further checks (Req 11.5) |
| Missing required ID on an artifact | Required-ID check | List the artifact and the missing ID type | non-zero exit (Req 10.4) |
| Unmet production-readiness item | `production-check.sh` | List each unmet check | non-zero exit |

**Principles**:
- Scripts MUST be **idempotent and read-only** — they never mutate the Boilerplate.
- Each script emits **exactly one** definitive summary line (Req 15.6) plus an itemized list of any problems, so output is unambiguous for both humans and CI.
- A YAML parse failure short-circuits dependent checks (you cannot validate links in unparseable data) and is reported as the root cause.
- Exit codes are stable: `0` = compliant, non-zero = non-compliant, so the scripts compose cleanly in CI pipelines.

---

## Testing Strategy

This feature mixes **structural/content assets** (best validated by example and smoke checks) with a **traceability logic layer** (well suited to property-based testing). The strategy uses both, applied where each is strongest.

### Property-Based Tests (the traceability logic layer)

- A property-based testing library appropriate to the implementation language of the validation logic is used (for example, **fast-check** if the logic layer is implemented in TypeScript/Node, or **Hypothesis** if Python). The team MUST NOT implement property generation from scratch.
- Each of Properties 1–9 is implemented by a **single** property-based test.
- Each property test runs a **minimum of 100 iterations**.
- Generators produce: random valid/invalid ID strings; random ID DAGs (with controlled injection of gaps, cycles, and dangling links); random matrix/YAML key-set pairs; random reference sets mixing relative/absolute/existing/missing paths; and random in-memory traceability models for the round-trip property.
- Property 3 (reachability) uses **model-based testing**: an independent, simple reference implementation of downstream reachability computes the expected gap set, which is compared against the validator's output.
- Each property test is tagged with a comment referencing its design property:
  - Tag format: **Feature: ai-agentic-boilerplate, Property {number}: {property_text}**

### Unit / Example Tests (specific behaviors and edge cases)

- ID parser edge cases: boundary numbers (`000`, `999`), wrong digit counts (`BR-1`, `BR-0001`), lowercase prefixes, unknown prefixes, missing hyphen.
- Reachability edge cases: a `BR` directly linked to `QA`; a long linear chain; a disconnected `BR`; a graph with a cycle (must not loop forever).
- Reference resolver: a reference with `https://` scheme; a `../` relative path that escapes the package; a valid nested relative path.
- Validator outcome contract: one fixture with zero gaps (expect exit 0 + "no gaps detected"); one fixture with multiple gaps (expect non-zero + "gaps detected" + complete list).

### Structural / Smoke Tests (the document package)

These verify the deliverable's shape (presence/structure) rather than input-varying logic — running them 100 times adds no value, so they execute once:

- **Tree completeness**: every required file/directory from the Architecture tree exists (Reqs 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 11.1, 14.1, 14.2, 15.1).
- **Schema presence per document**: each `SKILL.md` has all required headings (Req 4.3); each lifecycle doc declares Owned/Referenced IDs (Req 7.3); each rule file states Scope + Lifecycle stages (Req 3.4); each eval lists criteria + scale (Req 6.2).
- **Entrypoint consistency**: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` each reference `.ai/rules|skills|prompts` and list all 5 agents (Reqs 2.2, 2.5).
- **Scaffold check**: scaffold dirs contain a `README.md` and **no** application source files (Reqs 14.3, 14.4).
- **English-name check**: all directory and file names are ASCII English even though prose may be Indonesian (Reqs 12.2, 12.3).
- **Prefix-set check**: documented prefixes equal the 12 required prefixes (Req 10.1).
- **Script headers**: each script begins with a purpose/usage header comment (Req 15.5).

### Integration Tests (end-to-end on the Case Study data)

- Run `validate-traceability.sh` against the shipped Case Study `requirements.yml` + `traceability-matrix.md`: expect exit 0 and "no gaps detected", proving the example is internally complete (Reqs 16.2, 16.3).
- Run `production-check.sh` against `12-production-readiness.md`: expect a clean pass for the Case Study.

### Why PBT is scoped to the traceability layer only

Per the design guidance, PBT is **not** applied to: the placeholder scaffold folders (no logic), the prose/conceptual primer (qualitative), the rule/skill/prompt/eval document bodies (authored content), or the Mermaid diagrams. Those are covered by smoke, schema-presence, and reviewer-rubric (eval) checks instead. PBT is reserved for the ID/graph/serialization logic where "for all inputs" statements are meaningful and 100+ iterations meaningfully expand coverage.
