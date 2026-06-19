# Eval: requirement-quality-rubric

## Scores artifact type

Discovery and Product Definition artifacts: [`../../docs/01-business-analysis.md`](../../docs/01-business-analysis.md),
[`../../docs/02-prd.md`](../../docs/02-prd.md), and
[`../../docs/05-user-stories.md`](../../docs/05-user-stories.md).

## Scores Traceable_ID types

`BR`, `PRD`, `US`, `AC`, `NFR`.

## Scoring scale

Each criterion is scored on a 0–4 scale:

| Score | Level | Meaning |
|-------|-------|---------|
| 0 | Absent | The quality is missing entirely. |
| 1 | Poor | Present but mostly inadequate; major rework needed. |
| 2 | Fair | Partially meets the bar; notable gaps remain. |
| 3 | Good | Meets the bar with minor issues. |
| 4 | Excellent | Fully meets the bar; no rework needed. |

A requirement artifact passes when every criterion scores **3 or higher**.

## Criteria

| Criterion | 0 | 1 | 2 | 3 | 4 |
|-----------|---|---|---|---|---|
| **EARS-pattern compliance** | No EARS structure | Few criteria use EARS | About half follow EARS | Most acceptance criteria use a correct EARS pattern (`WHEN/IF/WHERE … THE system SHALL …`) | Every acceptance criterion uses the correct EARS pattern with the right trigger keyword |
| **Testability** | Not verifiable | Mostly subjective | Some criteria measurable | Most criteria are objectively verifiable and can map to a `QA` | Every criterion is objectively verifiable with a clear pass/fail and maps to at least one `QA` |
| **Clarity & unambiguity** | Unintelligible | Frequently ambiguous | Some ambiguity | Mostly clear and single-meaning | Every statement has exactly one interpretation |
| **Atomicity** | Tangled | Many compound items | Some compound items | Mostly one need per item | Each requirement expresses exactly one need |
| **Traceability** | No IDs | IDs missing or malformed | Some IDs/links present | Valid `PREFIX-NNN` IDs with most upstream links | Every item has a valid ID and a correct upstream link recorded in `requirements.yml` |
| **Completeness of scope** | Empty | Major gaps | Partial coverage | Covers most in-scope needs | Covers all in-scope needs with explicit out-of-scope notes |
