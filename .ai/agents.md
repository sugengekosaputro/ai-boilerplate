# Agent Definitions

This is the **single, discoverable location** that documents all five agent
roles used in this boilerplate. Every Agent Entrypoint
([`../AGENTS.md`](../AGENTS.md), [`../CLAUDE.md`](../CLAUDE.md),
[`../GEMINI.md`](../GEMINI.md)) references this file.

The five agents form a relay: each one owns a part of the idea-to-production
lifecycle, owns specific Traceable ID types, and hands its output off to the
next. The Traceable ID scheme is defined in
[`../docs/traceability/id-scheme.md`](../docs/traceability/id-scheme.md).

---

## Lifecycle → Agent map

| Stage | Lifecycle Doc(s) | Owning Agent | Owns ID Types |
|-------|------------------|--------------|---------------|
| Discovery | [`../docs/00-project-brief.md`](../docs/00-project-brief.md), [`../docs/01-business-analysis.md`](../docs/01-business-analysis.md) | [Business Analyst](#business-analyst) | `BR` |
| Product Definition | [`../docs/02-prd.md`](../docs/02-prd.md), [`../docs/03-mvp-scope.md`](../docs/03-mvp-scope.md), [`../docs/05-user-stories.md`](../docs/05-user-stories.md), [`../docs/06-nfr.md`](../docs/06-nfr.md) | [Product Manager](#product-manager) | `PRD`, `US`, `AC`, `NFR` |
| Design | [`../docs/04-domain-model.md`](../docs/04-domain-model.md), [`../docs/07-architecture.md`](../docs/07-architecture.md), [`../docs/08-api-contract.md`](../docs/08-api-contract.md), [`../docs/09-db-design.md`](../docs/09-db-design.md), [`../docs/adr/`](../docs/adr/) | [Architect](#architect) | `ADR`, `API`, `DB` |
| Implementation | [`../docs/10-implementation-plan.md`](../docs/10-implementation-plan.md) | [Implementer](#implementer) | `BE`, `FE` |
| Review/QA | [`../docs/11-test-plan.md`](../docs/11-test-plan.md) | [Reviewer/QA](#reviewerqa) | `QA` |
| Release | [`../docs/12-production-readiness.md`](../docs/12-production-readiness.md) | [Reviewer/QA](#reviewerqa) | `OBS` |

---

## Business Analyst

- **Purpose:** Turn a raw idea into clear, traceable business requirements.
- **Inputs:** Project brief, stakeholder input.
- **Outputs:** [`../docs/01-business-analysis.md`](../docs/01-business-analysis.md)
  (and contributes to [`../docs/00-project-brief.md`](../docs/00-project-brief.md)).
- **Owned ID types:** `BR`
- **Prompt / Eval:** [`prompts/01-discovery.md`](prompts/01-discovery.md) /
  [`evals/requirement-quality-rubric.md`](evals/requirement-quality-rubric.md)
- **Hand-off:** Passes the set of `BR` IDs to the **Product Manager**.

---

## Product Manager

- **Purpose:** Define product scope, user stories, acceptance criteria, and
  non-functional requirements.
- **Inputs:** `BR` (from the Business Analyst).
- **Outputs:** [`../docs/02-prd.md`](../docs/02-prd.md),
  [`../docs/03-mvp-scope.md`](../docs/03-mvp-scope.md),
  [`../docs/05-user-stories.md`](../docs/05-user-stories.md),
  [`../docs/06-nfr.md`](../docs/06-nfr.md).
- **Owned ID types:** `PRD`, `US`, `AC`, `NFR`
- **Skills:** [`skills/prd-generator/SKILL.md`](skills/prd-generator/SKILL.md),
  [`skills/mvp-breakdown/SKILL.md`](skills/mvp-breakdown/SKILL.md)
- **Hand-off:** Passes `US`, `AC`, and `NFR` IDs to the **Architect**.

---

## Architect

- **Purpose:** Design the system, data model, APIs, and record architecture
  decisions.
- **Inputs:** `US`, `AC`, `NFR` (from the Product Manager).
- **Outputs:** [`../docs/04-domain-model.md`](../docs/04-domain-model.md),
  [`../docs/07-architecture.md`](../docs/07-architecture.md),
  [`../docs/08-api-contract.md`](../docs/08-api-contract.md),
  [`../docs/09-db-design.md`](../docs/09-db-design.md), and ADRs under
  [`../docs/adr/`](../docs/adr/).
- **Owned ID types:** `ADR`, `API`, `DB`
- **Skills:** [`skills/technical-design/SKILL.md`](skills/technical-design/SKILL.md),
  [`skills/db-review/SKILL.md`](skills/db-review/SKILL.md)
- **Hand-off:** Passes `API`, `DB`, and `US` IDs to the **Implementer**.

---

## Implementer

- **Purpose:** Plan and build the backend and frontend.
- **Inputs:** `API`, `DB`, `US` (from the Architect).
- **Outputs:** [`../docs/10-implementation-plan.md`](../docs/10-implementation-plan.md).
- **Owned ID types:** `BE`, `FE`
- **Skill:** [`skills/feature-implementation/SKILL.md`](skills/feature-implementation/SKILL.md)
- **Hand-off:** Passes `BE` and `FE` IDs to the **Reviewer/QA**.

---

## Reviewer/QA

- **Purpose:** Verify quality through tests, then confirm production readiness
  and observability.
- **Inputs:** `BE`, `FE`, `AC`, `NFR` (from the Implementer and earlier stages).
- **Outputs:** [`../docs/11-test-plan.md`](../docs/11-test-plan.md),
  [`../docs/12-production-readiness.md`](../docs/12-production-readiness.md).
- **Owned ID types:** `QA`, `OBS`
- **Skills:** [`skills/code-review/SKILL.md`](skills/code-review/SKILL.md),
  [`skills/production-readiness/SKILL.md`](skills/production-readiness/SKILL.md)
- **Hand-off:** Final stage — releases the feature. `OBS` signals close the loop
  back to the `NFR` they monitor.

---

## Shared-artifact ownership (owner vs reviewer)

Some artifacts are produced by one agent but consumed and reviewed by another.
To avoid ambiguity, the **owner** is the agent that creates and maintains the
artifact (and owns its IDs); the **reviewer** is the agent that consumes it and
checks it against their own stage's needs.

| Artifact | Owner | Reviewer | Note |
|----------|-------|----------|------|
| [`../docs/08-api-contract.md`](../docs/08-api-contract.md) (`API`) | Architect | Implementer | Implementer builds against the contract and flags gaps back to the Architect |
| [`../docs/09-db-design.md`](../docs/09-db-design.md) (`DB`) | Architect | Implementer | Implementer verifies migrations are feasible |
| [`../docs/06-nfr.md`](../docs/06-nfr.md) (`NFR`) | Product Manager | Architect, Reviewer/QA | Architect designs to meet NFRs; Reviewer/QA verifies and monitors them |
| [`../docs/05-user-stories.md`](../docs/05-user-stories.md) (`US`, `AC`) | Product Manager | Architect, Implementer, Reviewer/QA | `AC` becomes the basis for `QA` test cases |
| [`../docs/10-implementation-plan.md`](../docs/10-implementation-plan.md) (`BE`, `FE`) | Implementer | Reviewer/QA | Reviewer/QA derives test coverage from the tasks |

The rule of thumb: **exactly one agent owns each ID type** (see the
[Lifecycle → Agent map](#lifecycle--agent-map)); any other agent touching that
artifact does so as a reviewer, not an owner.
