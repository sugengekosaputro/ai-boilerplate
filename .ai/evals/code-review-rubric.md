# Eval: code-review-rubric

## Scores artifact type

Implementation and Review artifacts: the backend/frontend changes planned in
[`../../docs/10-implementation-plan.md`](../../docs/10-implementation-plan.md)
and the test cases in [`../../docs/11-test-plan.md`](../../docs/11-test-plan.md).

## Scores Traceable_ID types

`BE`, `FE`, `QA` (referencing upstream `API`, `DB`, `US`, `AC`).

## Scoring scale

Each criterion is scored on a 0–4 scale:

| Score | Level | Meaning |
|-------|-------|---------|
| 0 | Absent | The quality is missing entirely. |
| 1 | Poor | Present but mostly inadequate; major rework needed. |
| 2 | Fair | Partially meets the bar; notable gaps remain. |
| 3 | Good | Meets the bar with minor issues. |
| 4 | Excellent | Fully meets the bar; no rework needed. |

An implementation/review artifact passes when every criterion scores **3 or higher**.

## Criteria

| Criterion | 0 | 1 | 2 | 3 | 4 |
|-----------|---|---|---|---|---|
| **Correctness vs. acceptance criteria** | Does not work | Meets few `AC` | Meets some `AC` | Meets most `AC` | Meets every `AC` with verified behavior |
| **Rule compliance** | Violates rules | Frequent violations | Some violations | Minor deviations from the rule files | Fully complies with [`../rules/engineering-principles.md`](../rules/engineering-principles.md) and the stack rules |
| **Test coverage** | No tests | Sparse tests | Partial coverage | Most `AC` map to a `QA` | Every `AC` maps to at least one `QA` of an appropriate type |
| **Readability & maintainability** | Unreadable | Hard to follow | Mixed quality | Mostly clear, well-named | Clear, well-named, single-responsibility units |
| **Error handling & security** | Ignored | Many gaps | Some gaps | Most inputs validated, errors handled | All inputs validated, errors explicit, no secrets in source |
| **Traceability** | No IDs | IDs missing or malformed | Some IDs/links present | Valid IDs with most upstream links | Every `BE`/`FE`/`QA` has a valid ID and correct upstream link in `requirements.yml` |
