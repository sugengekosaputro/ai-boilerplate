# Production Rules

Production-readiness standards that every deployable artifact must meet. These
rules build on [`engineering-principles.md`](engineering-principles.md) and are
the basis for [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md)
and [`../../scripts/production-check.sh`](../../scripts/production-check.sh).

## Scope

- Governs observability, security, reliability, and operability of any service
  before it is released.
- Owns `OBS` Traceable IDs at the release stage.

## Lifecycle stages

- Primary: Release.
- Secondary: Review/QA (readiness verification), Design (designing to meet these
  standards).

## Constraints

### Observability

- [ ] Every service emits structured logs (e.g. JSON) with a correlation/request
  ID propagated across calls.
- [ ] Each user-facing operation has at least one metric (success rate and
  latency) recorded as an `OBS` ID and linked to the `NFR` it supports.
- [ ] Every `OBS` signal that represents a service-level objective has a defined
  alert threshold.
- [ ] A health/readiness endpoint exists and is used by the orchestrator's
  liveness/readiness probes.

### Security

- [ ] All external traffic is served over TLS; no plaintext transport in any
  shared environment.
- [ ] Secrets are injected at runtime from a secret manager or environment, never
  baked into images or committed.
- [ ] Authentication and authorization are enforced on every non-public
  endpoint.
- [ ] Dependencies are scanned for known vulnerabilities, and the build fails on
  unresolved critical/high findings.

### Reliability & operability

- [ ] The service defines resource requests/limits and handles graceful
  shutdown on termination signals.
- [ ] Outbound calls to dependencies have timeouts and a retry/backoff or
  circuit-breaker policy.
- [ ] A rollback procedure is documented and the deployment is reversible.
- [ ] Configuration is environment-specific and validated at startup; the
  service fails fast on invalid/missing required configuration.
- [ ] Every `AC` has at least one passing `QA` test before release, and the
  release is blocked otherwise.
