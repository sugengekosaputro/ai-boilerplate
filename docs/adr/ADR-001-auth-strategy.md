# ADR-001: Authentication Strategy

> Case Study record for the Auth + CRUD example. IDs are defined in
> [`../traceability/requirements.yml`](../traceability/requirements.yml).

## Status

accepted

## Context

The system must let users access it securely (`BR-001`), and the product scope
calls for email/password login (`US-001`). The non-functional target `NFR-001`
requires authenticated requests to resolve quickly (auth response < 300 ms p95)
and credentials to be stored as bcrypt hashes. We need a session mechanism that
authenticates each request without a per-request database lookup, works across a
stateless, horizontally scaled backend, and is simple for any AI coding agent to
implement consistently.

## Decision

We will use **JWT (JSON Web Token) session tokens**. On successful login,
`POST /auth/login` (`API-001`) issues a signed JWT carrying the user id, tenant
id, and roles, with a short expiry. Clients send the token as a
`Authorization: Bearer <token>` header on subsequent requests; the backend
verifies the signature and claims locally. The signing key is sourced from the
environment/secret store, never committed. Passwords are verified against bcrypt
hashes stored in the `users` table (`DB-001`).

## Consequences

- **Easier**: stateless verification scales horizontally with no shared session
  store; the tenant claim feeds directly into the multitenancy scoping decided
  in [`ADR-002-multitenancy-strategy.md`](ADR-002-multitenancy-strategy.md).
- **Harder**: tokens cannot be revoked before expiry without extra machinery, so
  we keep expiry short and accept that immediate revocation is out of scope for
  the Case Study.
- **Follow-up**: the login success/failure rate and latency are monitored by
  `OBS-001`, and the success/failure paths are verified by `QA-001`.

## Related Traceable_IDs

- Upstream: NFR-001, US-001
- Downstream: API-001, DB-001, BE-001
