# Infra Scaffold — `docker`

This directory is a **placeholder scaffold**. The Boilerplate ships it empty so a
Consumer has a clear home for container build and runtime definitions.

## Purpose

Holds the containerization assets for the project: how the backend, frontend, and
their dependencies are packaged and run locally or in an environment.

## What a Consumer places here

- `Dockerfile`s for the backend and frontend applications.
- `docker-compose.yml` (or equivalent) wiring the services and a database for
  local development.
- Container environment and entrypoint configuration.

## Rules to follow

- Production standards (image hygiene, secrets, health checks):
  [`../../.ai/rules/production-rules.md`](../../.ai/rules/production-rules.md)
- Readiness expectations: [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md)

No application or infrastructure source files are included by the Boilerplate
itself — this is placeholder scope only.
