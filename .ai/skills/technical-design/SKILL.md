# Skill: technical-design

## Purpose

Design the system to satisfy the user stories, acceptance criteria, and
non-functional requirements: choose an architecture, define the API contract,
and record the decisions as ADRs. This skill performs the repeatable task of
turning requirements into a buildable technical design.

## Inputs

- [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) — the source of `US` and `AC` IDs.
- [`../../../docs/06-nfr.md`](../../../docs/06-nfr.md) — the source of `NFR` IDs.

## Outputs

- [`../../../docs/07-architecture.md`](../../../docs/07-architecture.md) — architecture overview and technology choices.
- [`../../../docs/08-api-contract.md`](../../../docs/08-api-contract.md) — the API contract, each endpoint carrying an `API-NNN` ID.
- ADRs under [`../../../docs/adr/`](../../../docs/adr/) — each recorded decision carrying an `ADR-NNN` ID.

## Traceable IDs

- Consumes: `[US, AC, NFR]`
- Produces: `[ADR, API]`

## Lifecycle stage

Design. The produced `ADR` and `API` artifacts belong to the Design stage and
are owned by the Architect.

## Linked Prompt

[`../../prompts/03-technical-design.md`](../../prompts/03-technical-design.md)

## Linked Eval

[`../../evals/technical-design-rubric.md`](../../evals/technical-design-rubric.md)

## Procedure

1. Read the `US`/`AC` in [`../../../docs/05-user-stories.md`](../../../docs/05-user-stories.md) and the `NFR` in [`../../../docs/06-nfr.md`](../../../docs/06-nfr.md).
2. Identify the major design decisions the requirements force; record each as an `ADR-NNN` using [`../../../docs/adr/ADR-000-template.md`](../../../docs/adr/ADR-000-template.md), linking it upstream to the driving `NFR`/`US`.
3. Draft the architecture (components, technology choices, cross-cutting concerns) in [`../../../docs/07-architecture.md`](../../../docs/07-architecture.md), referencing the relevant `ADR` IDs.
4. Define the API contract in [`../../../docs/08-api-contract.md`](../../../docs/08-api-contract.md): assign an `API-NNN` ID per endpoint and link each to the `US` it serves and the `ADR` that shaped it.
5. Confirm every `NFR` is addressed by at least one design choice or `ADR`.
6. Score the design against [`../../evals/technical-design-rubric.md`](../../evals/technical-design-rubric.md) and revise.
7. Record every created or updated `ADR` and `API` ID with their upstream links in [`../../../docs/traceability/requirements.yml`](../../../docs/traceability/requirements.yml).
