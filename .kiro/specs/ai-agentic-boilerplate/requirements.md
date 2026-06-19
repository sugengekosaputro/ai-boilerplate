# Requirements Document

## Introduction

This feature defines a **downloadable, reusable, and tool-agnostic boilerplate for learning Agentic Engineering**. The boilerplate is a project template (a directory tree of Markdown, YAML, and configuration files plus optional scaffolding folders) that a developer can copy into any new project and use immediately with multiple AI coding agents (Codex, Claude, Gemini, and similar).

The boilerplate teaches and operationalizes the core building blocks of agentic engineering — **rules, skills, MCP (Model Context Protocol), prompts, evals, agent definitions, and traceability** — while guiding a feature from idea to production through a documented lifecycle. Every artifact produced along that lifecycle carries a **traceable ID**, and a **traceability matrix** links business requirements all the way down to tests and observability.

The boilerplate is aimed at an experienced backend/frontend developer (NestJS, Angular, PostgreSQL background) who is new to AI engineering. Therefore the boilerplate embeds **beginner-friendly conceptual explanations** (written in Indonesian where it aids understanding, while keeping file names, IDs, and structural conventions in English).

A single **case study** is threaded through every template and example: a simple **Authentication** feature plus **CRUD for User, Role, and Task assignment**.

> **Note on clarifications (all confirmed during review):**
> 1. **Backend stack** — Confirmed as **Spring Boot**, matching the original reference structure (`springboot-app`, `springboot-rules.md`). The backend rules file is named `springboot-rules.md`.
> 2. **Agent roster** — Confirmed: exactly **5 agents** are defined — Business Analyst, Product Manager, Architect, Implementer, and Reviewer/QA.
> 3. **Scaffolding scope** — Confirmed: the boilerplate fully populates `.ai/` and `docs/`; code folders (`backend/`, `frontend/`, `infra/`) are created as **placeholder scaffolds with README guidance only** (no application code).
>
> See Requirements 13, 9, and 14 respectively.

## Glossary

- **Boilerplate**: The complete, downloadable project template directory tree that is the deliverable of this feature.
- **AI_Directory**: The `.ai/` directory inside the Boilerplate, containing `rules/`, `skills/`, `prompts/`, and `evals/`.
- **Docs_Structure**: The `docs/` directory inside the Boilerplate, containing the lifecycle documents, the `adr/` subdirectory, and the `traceability/` subdirectory.
- **Agent_Entrypoint**: A tool-specific root file (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) that points an AI coding agent to the shared rules, skills, and prompts.
- **Rule**: A persistent instruction file in `.ai/rules/` that constrains how agents work (engineering principles, stack conventions, production standards).
- **Skill**: A self-contained capability package in `.ai/skills/{name}/` whose entry document is `SKILL.md`, describing a repeatable task an agent can perform.
- **Prompt**: A reusable prompt template in `.ai/prompts/` tied to a lifecycle stage.
- **Eval**: A rubric file in `.ai/evals/` used to score the quality of an artifact.
- **Agent_Definition**: A documented role specification describing one of the 5 agents (purpose, inputs, outputs, owned artifacts, hand-offs).
- **Traceability_System**: The combination of the ID scheme, `requirements.yml`, and `traceability-matrix.md` that links artifacts across the lifecycle.
- **Traceable_ID**: A unique identifier following the defined ID scheme (e.g., `BR-001`, `US-001`, `QA-001`).
- **Lifecycle**: The end-to-end sequence of stages from idea to release that the Boilerplate documents and supports.
- **Case_Study**: The worked example (Auth + CRUD for User, Role, Task assignment) used to populate templates and examples.
- **Consumer**: A developer who downloads and reuses the Boilerplate in a new project.
- **Validation_Script**: A shell script in `scripts/` that checks an invariant of the Boilerplate (e.g., traceability completeness).

## Requirements

### Requirement 1: Downloadable, Reusable, Self-Contained Package

**User Story:** As a developer learning AI engineering, I want a self-contained downloadable boilerplate, so that I can copy it into any new project and start without external setup.

#### Acceptance Criteria

1. THE Boilerplate SHALL be organized as a single root directory tree that a Consumer can copy into a new project in one operation.
2. THE Boilerplate SHALL contain only Markdown, YAML, configuration, and shell-script files, with no dependency on a hosted service to be readable.
3. THE Boilerplate SHALL include a root `README.md` that describes the directory layout and the steps a Consumer follows to reuse the Boilerplate.
4. WHERE a file references another file in the Boilerplate, THE Boilerplate SHALL use repository-relative paths.
5. IF a referenced file path does not exist within the Boilerplate, THEN THE Boilerplate SHALL be considered non-compliant and the broken reference SHALL be listed by a Validation_Script.

### Requirement 2: Tool-Agnostic Agent Entrypoints

**User Story:** As a developer, I want tool-agnostic agent entrypoints, so that I can use the same boilerplate with Codex, Claude, or Gemini.

#### Acceptance Criteria

1. THE Boilerplate SHALL provide three Agent_Entrypoint files at the project root: `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`.
2. Each Agent_Entrypoint SHALL reference the shared `.ai/rules/`, `.ai/skills/`, and `.ai/prompts/` directories as the single source of truth.
3. THE Boilerplate SHALL keep tool-specific instructions out of `.ai/rules/`, `.ai/skills/`, and `.ai/prompts/` so that those directories remain tool-agnostic.
4. WHERE tool-specific behavior is required, THE Boilerplate SHALL document that behavior only inside the corresponding Agent_Entrypoint file.
5. Each Agent_Entrypoint SHALL list the 5 Agent_Definitions and state where each Agent_Definition is documented.

### Requirement 3: Engineering Rules Directory

**User Story:** As a developer, I want a set of rules files, so that agents follow consistent engineering and stack conventions across every project.

#### Acceptance Criteria

1. THE AI_Directory SHALL contain a `rules/` subdirectory holding `engineering-principles.md`, `springboot-rules.md`, `angular-rules.md`, `postgresql-rules.md`, and `production-rules.md`.
2. THE `engineering-principles.md` file SHALL document tool-agnostic engineering principles that apply to every stack.
3. THE `springboot-rules.md` file SHALL document conventions for the Spring Boot backend stack (see Requirement 13).
4. Each Rule file SHALL state its scope and the lifecycle stages to which the Rule applies.
5. WHERE a Rule expresses a constraint, THE Rule SHALL phrase the constraint as a verifiable statement rather than a vague preference.

### Requirement 4: Skills Directory with SKILL.md Entries

**User Story:** As a developer, I want reusable skills, so that agents can perform repeatable lifecycle tasks in a structured way.

#### Acceptance Criteria

1. THE AI_Directory SHALL contain a `skills/` subdirectory with one subdirectory for each of these skills: `prd-generator`, `mvp-breakdown`, `technical-design`, `db-review`, `feature-implementation`, `code-review`, and `production-readiness`.
2. Each Skill subdirectory SHALL contain a `SKILL.md` file as its entry document.
3. Each `SKILL.md` SHALL document the Skill purpose, required inputs, produced outputs, the Traceable_ID types the Skill produces or consumes, and a step-by-step procedure.
4. Each `SKILL.md` SHALL reference the Prompt and Eval that correspond to the Skill where one exists.
5. WHERE a Skill produces an artifact, THE `SKILL.md` SHALL state which Lifecycle stage the artifact belongs to.

### Requirement 5: Prompts Directory by Lifecycle Stage

**User Story:** As a developer, I want stage-based prompt templates, so that I can drive each lifecycle stage with a consistent starting prompt.

#### Acceptance Criteria

1. THE AI_Directory SHALL contain a `prompts/` subdirectory with `01-discovery.md`, `02-prd.md`, `03-technical-design.md`, `04-implementation.md`, `05-review.md`, and `06-release.md`.
2. Each Prompt SHALL state the Lifecycle stage it serves, the expected inputs, and the expected output artifacts with their Traceable_ID types.
3. Each Prompt SHALL instruct the agent to record the Traceable_IDs of artifacts it creates or updates.
4. THE prompt files SHALL be ordered so that the numeric prefix reflects the Lifecycle sequence.

### Requirement 6: Evaluation Rubrics

**User Story:** As a developer, I want evaluation rubrics, so that I can score the quality of artifacts produced at each stage.

#### Acceptance Criteria

1. THE AI_Directory SHALL contain an `evals/` subdirectory with `requirement-quality-rubric.md`, `technical-design-rubric.md`, `code-review-rubric.md`, and `production-readiness-rubric.md`.
2. Each Eval SHALL list named scoring criteria and a defined scoring scale.
3. Each Eval SHALL identify which artifact type and Traceable_ID types the Eval scores.
4. THE `requirement-quality-rubric.md` SHALL include criteria for EARS pattern compliance and testability.

### Requirement 7: Lifecycle Documentation Structure

**User Story:** As a developer, I want a numbered docs structure covering the whole lifecycle, so that every stage has a dedicated document with a template.

#### Acceptance Criteria

1. THE Docs_Structure SHALL contain `00-project-brief.md`, `01-business-analysis.md`, `02-prd.md`, `03-mvp-scope.md`, `04-domain-model.md`, `05-user-stories.md`, `06-nfr.md`, `07-architecture.md`, `08-api-contract.md`, `09-db-design.md`, `10-implementation-plan.md`, `11-test-plan.md`, and `12-production-readiness.md`.
2. Each lifecycle document SHALL contain a reusable template section and a Case_Study example section.
3. Each lifecycle document SHALL declare which Traceable_ID types it owns and which it references.
4. THE Docs_Structure SHALL document the mapping from each Lifecycle stage to its corresponding document.
5. THE numeric prefixes of the lifecycle documents SHALL reflect the Lifecycle sequence from idea to production readiness.

### Requirement 8: Architecture Decision Records

**User Story:** As a developer, I want ADR templates and examples, so that I can record architecture decisions with traceable IDs.

#### Acceptance Criteria

1. THE Docs_Structure SHALL contain an `adr/` subdirectory holding `ADR-001-auth-strategy.md` and `ADR-002-multitenancy-strategy.md`.
2. Each ADR SHALL follow a template containing context, decision, status, consequences, and references to related Traceable_IDs.
3. Each ADR SHALL carry an `ADR-NNN` Traceable_ID in its filename and heading.
4. THE `adr/` subdirectory SHALL include a template file or documented template section that a Consumer copies to create a new ADR.

### Requirement 9: Five Agent Definitions

**User Story:** As a developer, I want defined agent roles, so that I understand which agent owns which part of the lifecycle.

#### Acceptance Criteria

1. THE Boilerplate SHALL define exactly 5 Agent_Definitions: Business Analyst, Product Manager, Architect, Implementer, and Reviewer/QA.
2. Each Agent_Definition SHALL document the agent purpose, its input artifacts, its output artifacts, the Traceable_ID types it owns, and its hand-off to the next agent.
3. THE Boilerplate SHALL map each Lifecycle stage to the Agent_Definition responsible for that stage.
4. THE Boilerplate SHALL document each Agent_Definition in a single discoverable location referenced by every Agent_Entrypoint.
5. WHERE two Agent_Definitions share an artifact, THE Boilerplate SHALL state which agent owns the artifact and which agent reviews the artifact.

### Requirement 10: Traceable ID Scheme

**User Story:** As a developer, I want a consistent ID scheme, so that every artifact can be uniquely referenced and traced.

#### Acceptance Criteria

1. THE Traceability_System SHALL define the following Traceable_ID prefixes: `BR` (Business Requirement), `PRD` (Product Requirement), `US` (User Story), `AC` (Acceptance Criteria), `NFR` (Non-functional Requirement), `ADR` (Architecture Decision Record), `API` (API Contract), `DB` (Database Change), `BE` (Backend Task), `FE` (Frontend Task), `QA` (Test Case), and `OBS` (Monitoring/Observability).
2. THE Traceability_System SHALL define each Traceable_ID format as a prefix followed by a hyphen and a zero-padded three-digit number (for example, `BR-001`).
3. THE Boilerplate SHALL document the meaning, owner, and originating Lifecycle stage of each Traceable_ID prefix.
4. IF an artifact lacks a Traceable_ID required by its document type, THEN a Validation_Script SHALL report the missing ID.

### Requirement 11: Traceability Records and Matrix

**User Story:** As a developer, I want a machine-readable traceability record and a human-readable matrix, so that I can follow a requirement from business need to test and monitoring.

#### Acceptance Criteria

1. THE Docs_Structure SHALL contain a `traceability/` subdirectory holding `requirements.yml` and `traceability-matrix.md`.
2. THE `requirements.yml` file SHALL record each Traceable_ID together with its linked upstream and downstream Traceable_IDs.
3. THE `traceability-matrix.md` SHALL present the links from `BR` through `PRD`, `US`, `AC`, `NFR`, `API`, `DB`, `BE`, `FE`, `QA`, and `OBS` for the Case_Study.
4. WHEN a `BR` Traceable_ID has no downstream link to at least one `QA` Traceable_ID, THE Validation_Script SHALL report the gap.
5. THE `requirements.yml` SHALL be valid YAML that a Validation_Script can parse.

### Requirement 12: Beginner-Friendly Conceptual Explanations

**User Story:** As a developer new to AI engineering, I want beginner-friendly explanations of agentic concepts, so that I understand the difference between rules, skills, MCP, prompts, and evals.

#### Acceptance Criteria

1. THE Boilerplate SHALL include conceptual explanations that distinguish Rules, Skills, MCP, Prompts, and Evals, with a stated purpose and a usage example for each concept.
2. THE conceptual explanations SHALL be written in Indonesian where natural-language explanation aids understanding.
3. THE Boilerplate SHALL keep file names, directory names, and Traceable_IDs in English.
4. THE conceptual explanations SHALL include a section on MCP describing what MCP is and how an agent uses MCP to access external context or tools.
5. WHERE a concept maps to a directory in the Boilerplate, THE conceptual explanation SHALL name that directory.

### Requirement 13: Backend Stack Rules (Spring Boot)

**User Story:** As a Spring Boot developer, I want backend rules that match my stack, so that the boilerplate fits the technology I already use.

#### Acceptance Criteria

1. THE AI_Directory SHALL contain a backend rules file named `springboot-rules.md` documenting Spring Boot conventions, including layered architecture, dependency injection, Spring Data JPA, Bean Validation, and configuration management.
2. THE `springboot-rules.md` file SHALL reference the `postgresql-rules.md` file for database conventions.
3. WHERE the Consumer chooses a different backend stack, THE Boilerplate SHALL document how to replace `springboot-rules.md` with a stack-specific rules file that preserves the same scope and structure.
4. Each constraint in `springboot-rules.md` SHALL be phrased as a verifiable statement rather than a vague preference.

### Requirement 14: Code and Infrastructure Scaffold Folders (Placeholder Scope, Pending Confirmation)

**User Story:** As a developer, I want placeholder code and infra folders, so that I know where implementation belongs without the boilerplate shipping application code.

#### Acceptance Criteria

1. THE Boilerplate SHALL contain `backend/`, `frontend/angular-app/`, and `infra/` directories.
2. THE `infra/` directory SHALL contain `docker`, `ci`, and `k8s` subdirectories.
3. Each scaffold directory SHALL contain a `README.md` describing the directory purpose and what a Consumer places there.
4. THE Boilerplate SHALL NOT include compiled or runnable application source files within the scaffold directories in this initial scope.
5. IF the user confirms full code scaffolding during review, THEN the scaffold directories SHALL be expanded to include starter source files for the chosen stacks.

### Requirement 15: Validation Scripts

**User Story:** As a developer, I want validation scripts, so that I can automatically check traceability and run project checks.

#### Acceptance Criteria

1. THE Boilerplate SHALL contain a `scripts/` directory holding `validate-traceability.sh`, `run-all-tests.sh`, and `production-check.sh`.
2. WHEN `validate-traceability.sh` runs, THE script SHALL report any Traceable_ID in `requirements.yml` that lacks a required upstream or downstream link.
3. WHEN `validate-traceability.sh` detects no traceability gaps, THE script SHALL exit with a success status code.
4. IF a traceability gap is detected, THEN `validate-traceability.sh` SHALL exit with a non-success status code and list each gap.
5. Each script SHALL include header comments describing the script purpose and usage.
6. WHEN `validate-traceability.sh` completes, THE script SHALL report exactly one definitive outcome of either "gaps detected" or "no gaps detected".

### Requirement 16: Case Study Threaded Through Templates

**User Story:** As a developer, I want a consistent worked example, so that I can see how every template and ID connects across the lifecycle.

#### Acceptance Criteria

1. THE Boilerplate SHALL use the Case_Study (Authentication feature plus CRUD for User, Role, and Task assignment) as the example content in every lifecycle document.
2. THE Case_Study SHALL produce at least one example Traceable_ID for each defined prefix in Requirement 10.
3. THE Case_Study Traceable_IDs SHALL be linked end-to-end in `requirements.yml` and `traceability-matrix.md`.
4. THE Case_Study SHALL include an example ADR linked to the authentication strategy.
5. WHEN a lifecycle document presents its template, THE document SHALL present the Case_Study example separately from the blank template so the template stays reusable.
6. THE Boilerplate SHALL ensure every lifecycle document contains a presented blank template, since template reusability requires a template to be present.
