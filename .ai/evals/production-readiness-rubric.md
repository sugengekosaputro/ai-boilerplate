# Eval: production-readiness-rubric

## Scores artifact type

Release artifact: [`../../docs/12-production-readiness.md`](../../docs/12-production-readiness.md),
evaluated against [`../rules/production-rules.md`](../rules/production-rules.md).

## Scores Traceable_ID types

`OBS` (referencing upstream `NFR`, `QA`).

## Scoring scale

Each criterion is scored on a 0–4 scale:

| Score | Level | Meaning |
|-------|-------|---------|
| 0 | Absent | The quality is missing entirely. |
| 1 | Poor | Present but mostly inadequate; major rework needed. |
| 2 | Fair | Partially meets the bar; notable gaps remain. |
| 3 | Good | Meets the bar with minor issues. |
| 4 | Excellent | Fully meets the bar; no rework needed. |

A release is ready when every criterion scores **3 or higher**.

## Criteria

| Criterion | 0 | 1 | 2 | 3 | 4 |
|-----------|---|---|---|---|---|
| **Readiness checklist completeness** | No checklist | Few items | Partial checklist | Most items from `production-rules.md` covered | Every checklist item from [`../rules/production-rules.md`](../rules/production-rules.md) is addressed with evidence |
| **Observability coverage** | No signals | Few signals | Some `NFR`s monitored | Most `NFR`s have an `OBS` signal | Every monitorable `NFR` has an `OBS` metric/log/trace and an alert |
| **NFR loop closure** | No linkage | Signals unlinked | Some `OBS`→`NFR` links | Most `OBS` linked upstream to `NFR`/`QA` | Every `OBS` links upstream to the `NFR` it monitors and the `QA` that validates it |
| **Alerting & thresholds** | None | Undefined | Some thresholds | Most signals have thresholds and owners | Every alert has a defined threshold, severity, and owner |
| **Rollout & rollback safety** | None | Ad hoc | Partial plan | Documented rollout/rollback | Documented, tested rollout and rollback with clear triggers |
| **Traceability** | No IDs | IDs missing or malformed | Some IDs/links present | Valid IDs with most upstream links | Every `OBS` has a valid ID and correct upstream link in `requirements.yml` |
