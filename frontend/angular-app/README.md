# Frontend Scaffold — `angular-app`

This directory is a **placeholder scaffold**. The Boilerplate ships it empty so a
Consumer has a clear home for the frontend application without imposing any
generated source.

## Purpose

Holds the frontend application for the project. The reference stack is Angular,
but the directory is just a location — swap it for any frontend stack while
keeping the same scaffold role.

## What a Consumer places here

- The frontend application source (e.g. a generated Angular workspace: `src/`,
  `angular.json`, `package.json`, and component code).
- Frontend tests that implement the `QA` test cases from
  [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md).
- Code realizing the `FE-NNN` tasks listed in
  [`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md),
  consuming the endpoints defined in
  [`../../docs/08-api-contract.md`](../../docs/08-api-contract.md).

## Rules to follow

- Frontend stack constraints: [`../../.ai/rules/angular-rules.md`](../../.ai/rules/angular-rules.md)
- Tool-agnostic principles: [`../../.ai/rules/engineering-principles.md`](../../.ai/rules/engineering-principles.md)
- Production standards: [`../../.ai/rules/production-rules.md`](../../.ai/rules/production-rules.md)

No application source files are included by the Boilerplate itself — this is
placeholder scope only.
