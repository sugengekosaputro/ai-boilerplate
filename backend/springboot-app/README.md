# Backend Scaffold — `springboot-app`

This directory is a **placeholder scaffold**. The Boilerplate ships it empty so a
Consumer has a clear home for the backend application without imposing any
generated source.

## Purpose

Holds the backend service for the project. The reference stack is Spring Boot,
but the directory is just a location — swap it for any backend stack by following
the "swap this file" procedure documented in the backend rules.

## What a Consumer places here

- The backend application source (e.g. a generated Spring Boot project: `src/`,
  build files such as `pom.xml` or `build.gradle`, and application config).
- Backend tests that implement the `QA` test cases from
  [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md).
- Code realizing the `BE-NNN` tasks listed in
  [`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md).

## Rules to follow

- Backend stack constraints: [`../../.ai/rules/springboot-rules.md`](../../.ai/rules/springboot-rules.md)
- Database constraints: [`../../.ai/rules/postgresql-rules.md`](../../.ai/rules/postgresql-rules.md)
- Tool-agnostic principles: [`../../.ai/rules/engineering-principles.md`](../../.ai/rules/engineering-principles.md)
- Production standards: [`../../.ai/rules/production-rules.md`](../../.ai/rules/production-rules.md)

No application source files are included by the Boilerplate itself — this is
placeholder scope only.
