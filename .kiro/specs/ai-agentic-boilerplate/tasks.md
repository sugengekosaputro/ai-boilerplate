# Implementation Plan: AI Agentic Engineering Boilerplate

## Overview

This plan builds the downloadable, tool-agnostic **AI Agentic Engineering Boilerplate** as a single
copyable directory tree rooted at `/projects/sandbox/ai-boilerplate/`. (The `.kiro/specs/ai-agentic-boilerplate/`
folder holds the spec itself and is NOT part of the shipped boilerplate.)

The work proceeds incrementally:

1. **Foundation / skeleton** — directory tree, root `README.md`, and the three tool entrypoints.
2. **Traceability system** — ID-scheme documentation, `requirements.yml`, `traceability-matrix.md`.
3. **`.ai/` knowledge layer** — concepts primer, `agents.md`, rules, skills, prompts, evals.
4. **`docs/` lifecycle documents** — `00`–`12`, each with a blank Template + a separate Case Study Example.
5. **ADRs** — copy-to-create template plus the two Case Study records.
6. **Placeholder scaffolds** — `backend/`, `frontend/`, `infra/` with README-only guidance.
7. **Validation logic layer + scripts + tests** — the TypeScript/Node traceability library behind
   `validate-traceability.sh`, the three shell scripts, and the full test suite (9 property-based
   tests via **fast-check**, plus unit/example, structural/smoke, and integration tests).

The validation **logic layer** is implemented in **TypeScript/Node** (runner: Vitest; PBT library:
**fast-check** — generators are NOT hand-rolled). `validate-traceability.sh` shells into that library.
The Auth + CRUD (User / Role / Task assignment) Case Study is threaded through every document, and the
shipped `requirements.yml` + `traceability-matrix.md` are proven to pass `validate-traceability.sh`
(exit 0, "no gaps detected").

All paths below are relative to the boilerplate root `/projects/sandbox/ai-boilerplate/`.

## Tasks

- [x] 1. Establish boilerplate skeleton and root entrypoints
  - [x] 1.1 Create the full directory tree and placeholder anchors
    - Create every directory from the Architecture tree: `.ai/{rules,skills,prompts,evals}`, the seven `.ai/skills/{name}/` dirs, `docs/{adr,traceability}`, `backend/springboot-app/`, `frontend/angular-app/`, `infra/{docker,ci,k8s}/`, and `scripts/`
    - Create the seven skill subdirectories: `prd-generator`, `mvp-breakdown`, `technical-design`, `db-review`, `feature-implementation`, `code-review`, `production-readiness`
    - _Requirements: 1.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 11.1, 14.1, 14.2, 15.1_

  - [x] 1.2 Write the root `README.md`
    - Document the directory layout and the step-by-step reuse procedure a Consumer follows
    - Use only repository-relative paths for every cross-reference
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [x] 1.3 Write the three tool-agnostic Agent Entrypoints
    - Create `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md` using the identical shared skeleton from the design (Component 1)
    - Each references `.ai/rules/`, `.ai/skills/`, `.ai/prompts/` as the single source of truth and links `.ai/agents.md`
    - Each lists all 5 Agent_Definitions and where each is documented; confine any tool-specific behavior to a "Tool-specific notes" section
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 2. Build the Traceability System artifacts (ID scheme, YAML, matrix)
  - [x] 2.1 Document the Traceable ID scheme
    - In `docs/traceability/` (and referenced from `.ai/` per the design), document all 12 prefixes (`BR, PRD, US, AC, NFR, ADR, API, DB, BE, FE, QA, OBS`), the `PREFIX-NNN` format and regex, and the meaning/owner/originating-stage of each prefix
    - _Requirements: 10.1, 10.2, 10.3_

  - [x] 2.2 Author the Case Study `requirements.yml`
    - Create `docs/traceability/requirements.yml` as valid YAML following the design schema (`version`, `ids`, per-entry `title/type/stage/owner/source/upstream/downstream`)
    - Include at least one ID per prefix (thread `*-001` Auth and `*-002` Role/Task CRUD), with repo-relative `source` paths and bidirectionally consistent upstream/downstream links so every `BR` reaches a `QA`
    - _Requirements: 11.1, 11.2, 11.5, 16.2, 16.3_

  - [x] 2.3 Author the Case Study `traceability-matrix.md`
    - Create `docs/traceability/traceability-matrix.md` presenting the end-to-end `BR`→`OBS` rows for both Case Study threads
    - Ensure every ID in the matrix exists as a key in `requirements.yml`
    - _Requirements: 11.3, 16.3_

- [x] 3. Build the `.ai/` knowledge layer — concepts, agents, rules
  - [x] 3.1 Write the Agentic Concepts Primer (`.ai/README.md`)
    - Explain Rules, Skills, MCP, Prompts, and Evals (purpose + usage example each), including a dedicated MCP section; add the Concept→Directory map table
    - Write explanatory prose in Indonesian where it aids understanding while keeping all directory names, file names, and IDs in English
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

  - [x] 3.2 Write the 5 Agent Definitions (`.ai/agents.md`)
    - Document Business Analyst, Product Manager, Architect, Implementer, Reviewer/QA — each with purpose, inputs, outputs, owned ID types, and hand-off
    - Add the Lifecycle→Agent map and the shared-artifact owner-vs-reviewer section
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [x] 3.3 Write the rule files (`.ai/rules/`)
    - Create `engineering-principles.md`, `springboot-rules.md`, `angular-rules.md`, `postgresql-rules.md`, `production-rules.md`, each with Scope / Lifecycle stages / Constraints headers and verifiable (checkable) constraint statements
    - In `springboot-rules.md` cover layered architecture, dependency injection, Spring Data JPA, Bean Validation, configuration management; reference `postgresql-rules.md`; document the "swap this file" procedure for other backend stacks
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 13.1, 13.2, 13.3, 13.4_

- [x] 4. Build the `.ai/` knowledge layer — skills, prompts, evals
  - [x] 4.1 Write the seven `SKILL.md` files (`.ai/skills/{name}/SKILL.md`)
    - Author each skill (`prd-generator`, `mvp-breakdown`, `technical-design`, `db-review`, `feature-implementation`, `code-review`, `production-readiness`) using the identical SKILL.md contract (Purpose / Inputs / Outputs / Traceable IDs consumed+produced / Lifecycle stage / Linked Prompt / Linked Eval / Procedure)
    - Wire each skill's Consumes/Produces ID types, Linked Prompt, and Linked Eval per the design's skill table
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [x] 4.2 Write the six stage-ordered prompt files (`.ai/prompts/`)
    - Create `01-discovery.md`, `02-prd.md`, `03-technical-design.md`, `04-implementation.md`, `05-review.md`, `06-release.md`, each stating its lifecycle stage, expected inputs, and output artifacts with Traceable_ID types
    - Each prompt instructs the agent to record created/updated Traceable_IDs into `docs/traceability/requirements.yml`; numeric prefixes follow lifecycle order
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [x] 4.3 Write the four evaluation rubrics (`.ai/evals/`)
    - Create `requirement-quality-rubric.md`, `technical-design-rubric.md`, `code-review-rubric.md`, `production-readiness-rubric.md`, each with named criteria, a defined scoring scale, and the artifact/ID types it scores
    - Add EARS-pattern-compliance and testability criteria to `requirement-quality-rubric.md`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 5. Checkpoint — knowledge layer review
  - Ensure all `.ai/` files and traceability artifacts cross-reference using repo-relative paths and that IDs referenced in skills/prompts/evals exist in `requirements.yml`. Ask the user if questions arise.

- [x] 6. Build the lifecycle documents (`docs/00`–`12`)
  - [x] 6.1 Write `00`–`03` lifecycle documents
    - Create `00-project-brief.md`, `01-business-analysis.md` (owns `BR`), `02-prd.md` (owns `PRD`), `03-mvp-scope.md`
    - Each uses the universal contract (Purpose / Owned IDs / Referenced IDs / Lifecycle stage) with a blank **Template** section and a separate **Case Study Example** section
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 16.1, 16.5, 16.6_

  - [x] 6.2 Write `04`–`06` lifecycle documents
    - Create `04-domain-model.md`, `05-user-stories.md` (owns `US`, `AC`; ACs in EARS form), `06-nfr.md` (owns `NFR`, measurable targets)
    - Each ships a distinct blank Template and a separate Auth + CRUD Case Study Example
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 16.1, 16.5, 16.6_

  - [x] 6.3 Write `07`–`09` lifecycle documents
    - Create `07-architecture.md` (references `ADR`/`API`/`DB`, Mermaid component diagram), `08-api-contract.md` (owns `API`, endpoint table), `09-db-design.md` (owns `DB`, ER diagram)
    - Each ships a distinct blank Template and a separate Case Study Example
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 16.1, 16.5, 16.6_

  - [x] 6.4 Write `10`–`12` lifecycle documents
    - Create `10-implementation-plan.md` (owns `BE`, `FE`), `11-test-plan.md` (owns `QA`, each `AC`→≥1 `QA` coverage map), `12-production-readiness.md` (owns `OBS`, linked to `production-rules.md`)
    - Each ships a distinct blank Template and a separate Case Study Example
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 16.1, 16.5, 16.6_

  - [x] 6.5 Write the ADRs (`docs/adr/`)
    - Create `ADR-000-template.md` (copy-to-create), `ADR-001-auth-strategy.md` (Case Study, JWT session tokens), `ADR-002-multitenancy-strategy.md`
    - Each follows the ADR template (Status / Context / Decision / Consequences / Related Traceable_IDs) and carries its `ADR-NNN` ID in filename and heading
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 16.4_

- [x] 7. Create placeholder scaffold READMEs
  - [x] 7.1 Write scaffold guidance READMEs
    - Create `backend/springboot-app/README.md`, `frontend/angular-app/README.md`, `infra/docker/README.md`, `infra/ci/README.md`, `infra/k8s/README.md`, each describing the directory's purpose and what a Consumer places there
    - Add no application source files (placeholder scope only)
    - _Requirements: 14.1, 14.2, 14.3, 14.4_

- [x] 8. Implement the traceability validation logic layer (TypeScript/Node)
  - [x] 8.1 Set up the Node/TypeScript validation project under `scripts/`
    - Initialize `package.json`, `tsconfig.json`, Vitest, and **fast-check** in a `scripts/` sub-project; add the entry module the shell script will invoke
    - _Requirements: 15.1_

  - [x] 8.2 Implement the ID format parser/validator module
    - Implement `formatId(prefix, n)`, `parseId(str)`, and `isValidId(str)` enforcing `^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$`
    - _Requirements: 10.2, 10.4_

  - [x]* 8.3 Write property test for ID format validity and round-trip
    - **Property 1: ID format validity and round-trip**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 1`
    - **Validates: Requirements 10.2**

  - [x]* 8.4 Write unit/example tests for the ID parser
    - Boundary numbers (`000`, `999`), wrong digit counts (`BR-1`, `BR-0001`), lowercase prefixes, unknown prefixes, missing hyphen
    - _Requirements: 10.2_

  - [x] 8.5 Implement the YAML model loader and serializer
    - Parse `requirements.yml` into an in-memory traceability model and emit a model back to YAML; surface parser errors with location and short-circuit dependent checks on invalid YAML
    - _Requirements: 11.2, 11.5_

  - [x]* 8.6 Write property test for requirements.yml serialization round-trip
    - **Property 9: requirements.yml serialization round-trip**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 9`
    - **Validates: Requirements 11.5**

  - [x] 8.7 Implement referential-integrity and reverse-link consistency checks
    - Verify every `upstream`/`downstream` ID exists as a key and that links are bidirectionally consistent; report dangling links and asymmetric pairs
    - _Requirements: 11.2_

  - [x]* 8.8 Write property test for referential integrity and reverse-link consistency
    - **Property 2: Traceability referential integrity and reverse-link consistency**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 2`
    - **Validates: Requirements 11.2**

  - [x] 8.9 Implement BR→QA reachability check with an independent reference implementation
    - Compute, for each `BR`, whether a `QA` is reachable via downstream links (cycle-safe); use a simple independent reference reachability function for model-based comparison
    - _Requirements: 11.4, 15.2, 16.3_

  - [x]* 8.10 Write property test for business-requirement-to-test reachability
    - **Property 3: Business-requirement-to-test reachability** (model-based: reported gaps equal unreachable `BR` set)
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 3`
    - **Validates: Requirements 11.4, 15.2, 16.3**

  - [x]* 8.11 Write unit/example tests for reachability edge cases
    - `BR` directly linked to `QA`; long linear chain; disconnected `BR`; graph containing a cycle (must not loop forever)
    - _Requirements: 11.4_

  - [x] 8.12 Implement matrix/YAML consistency check
    - Extract IDs from `traceability-matrix.md`, compare against `requirements.yml` keys, and flag matrix IDs absent from the YAML key set
    - _Requirements: 11.3, 16.3_

  - [x]* 8.13 Write property test for matrix/YAML consistency
    - **Property 4: Matrix/YAML consistency**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 4`
    - **Validates: Requirements 11.3, 16.3**

  - [x] 8.14 Implement the file-reference resolver
    - Flag a reference as broken iff it is not repository-relative (absolute or carries a URL scheme) or it resolves to a path that does not exist within the package
    - _Requirements: 1.4, 1.5_

  - [x]* 8.15 Write property test for no broken file references
    - **Property 5: No broken file references**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 5`
    - **Validates: Requirements 1.4, 1.5**

  - [x]* 8.16 Write unit/example tests for the reference resolver
    - `https://`-scheme reference; `../` path escaping the package; valid nested relative path
    - _Requirements: 1.4, 1.5_

  - [x] 8.17 Implement the Case Study prefix-coverage check
    - Extract Case Study prefixes from `requirements.yml` and verify the set is a superset of all 12 defined prefixes
    - _Requirements: 16.2_

  - [x]* 8.18 Write property test for Case Study covering all 12 prefixes
    - **Property 8: Case Study covers all 12 prefixes**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 8`
    - **Validates: Requirements 16.2**

  - [x] 8.19 Implement the lifecycle-document Template/Example parser
    - Parse a `docs/NN-*.md` file and confirm it yields a non-empty "Template" section and a separate, non-empty "Case Study Example" section that are distinct (neither contained in the other)
    - _Requirements: 7.2, 16.5, 16.6_

  - [x]* 8.20 Write property test for distinct template and example sections
    - **Property 7: Every lifecycle document has a distinct template and example**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 7`
    - **Validates: Requirements 7.2, 16.5, 16.6**

  - [x] 8.21 Implement the definitive-outcome reporter and aggregate validator
    - Aggregate all checks and emit exactly one outcome: exit 0 + "no gaps detected" (empty gap list) when no gaps, or non-zero + "gaps detected" + an enumerated gap list otherwise
    - _Requirements: 10.4, 15.2, 15.3, 15.4, 15.6_

  - [x]* 8.22 Write property test for the validator definitive-outcome contract
    - **Property 6: Validator definitive-outcome contract**
    - Use fast-check, min 100 iterations; tag: `Feature: ai-agentic-boilerplate, Property 6`
    - **Validates: Requirements 10.4, 15.2, 15.3, 15.4, 15.6**

  - [x]* 8.23 Write unit/example tests for the outcome contract
    - One fixture with zero gaps (expect exit 0 + "no gaps detected"); one fixture with multiple gaps (expect non-zero + "gaps detected" + complete list)
    - _Requirements: 15.3, 15.4, 15.6_

- [ ] 9. Checkpoint — validation logic layer
  - Run the Vitest suite (`vitest --run`) and ensure all property and unit tests pass. Ask the user if questions arise.

- [x] 10. Wire the validation logic into the shell scripts
  - [x] 10.1 Implement `scripts/validate-traceability.sh`
    - Shell into the TypeScript validator entry module; forward its exit code and the single definitive outcome line; include a purpose/usage header comment
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 1.5, 10.4, 11.4_

  - [x] 10.2 Implement `scripts/run-all-tests.sh` and `scripts/production-check.sh`
    - `run-all-tests.sh` runs the Vitest suite (placeholder-aware for backend/frontend); `production-check.sh` checks `12-production-readiness.md` against `production-rules.md` and `OBS` links
    - Each script includes a purpose/usage header comment and a single definitive outcome line
    - _Requirements: 15.1, 15.5, 15.6_

  - [x]* 10.3 Write structural/smoke tests for the document package
    - Tree completeness; per-document schema presence (SKILL.md headings, lifecycle Owned/Referenced IDs, rule Scope+stages, eval criteria+scale); entrypoint consistency; scaffold README-only check; English-name check; prefix-set check; script header check (run once)
    - _Requirements: 2.1, 2.2, 2.5, 3.1, 3.4, 4.1, 4.3, 5.1, 6.1, 6.2, 7.1, 7.3, 8.1, 10.1, 11.1, 12.2, 12.3, 14.1, 14.2, 14.3, 14.4, 15.1, 15.5_

- [x] 11. Integration — prove the shipped Case Study passes validation
  - [x]* 11.1 Write integration test running `validate-traceability.sh` on the shipped data
    - Run against the shipped `requirements.yml` + `traceability-matrix.md`; assert exit 0 and "no gaps detected"
    - _Requirements: 16.2, 16.3, 15.3_

  - [x]* 11.2 Write integration test running `production-check.sh` on the Case Study
    - Assert a clean pass against `12-production-readiness.md`
    - _Requirements: 15.6_

  - [x] 11.3 Reconcile the shipped traceability data until validation is green
    - Run `validate-traceability.sh`; fix any gaps, dangling/asymmetric links, broken references, or missing prefixes in `requirements.yml`/`traceability-matrix.md` until it exits 0 with "no gaps detected"
    - _Requirements: 11.2, 11.3, 11.4, 16.2, 16.3, 1.5_

- [x] 12. Final checkpoint — full package validation
  - Run `run-all-tests.sh` and `validate-traceability.sh`; ensure all tests pass and the boilerplate reports "no gaps detected". Ask the user if questions arise.

## Task Dependency Graph

```mermaid
graph TD
    T1[1. Skeleton + entrypoints]
    T2[2. Traceability artifacts]
    T3[3. .ai knowledge: concepts/agents/rules]
    T4[4. .ai knowledge: skills/prompts/evals]
    T5[5. Checkpoint: knowledge layer]
    T6[6. Lifecycle docs 00-12 + ADRs]
    T7[7. Placeholder scaffold READMEs]
    T8[8. Validation logic layer TS/Node]
    T9[9. Checkpoint: logic layer]
    T10[10. Wire shell scripts]
    T11[11. Integration on Case Study]
    T12[12. Final checkpoint]

    T1 --> T2
    T1 --> T3
    T2 --> T4
    T3 --> T4
    T4 --> T5
    T5 --> T6
    T1 --> T7
    T2 --> T6
    T6 --> T8
    T2 --> T8
    T8 --> T9
    T9 --> T10
    T10 --> T11
    T7 --> T11
    T6 --> T11
    T11 --> T12
```

## Notes

- Tasks marked with `*` are optional test sub-tasks (property, unit/example, structural/smoke, integration) and can be skipped for a faster MVP; top-level tasks are never optional.
- The validation **logic layer** is implemented in **TypeScript/Node** with **fast-check** (min 100 iterations per property test); generators are NOT hand-rolled.
- Each of the 9 design Correctness Properties maps to exactly one property-based test (tasks 8.3, 8.6, 8.8, 8.10, 8.13, 8.15, 8.18, 8.20, 8.22).
- The boilerplate is created at the project root `/projects/sandbox/ai-boilerplate/`; the `.kiro/specs/` folder is the spec and is excluded from the deliverable.
- The Auth + CRUD (User/Role/Task assignment) Case Study is threaded through every document and proven internally complete by the integration tasks.
- Every task references the requirement IDs it implements and, where applicable, the design property it validates.
