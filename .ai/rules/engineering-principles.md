# Engineering Principles

Tool-agnostic engineering principles that apply to **every** stack and every
lifecycle stage. These are the baseline constraints; stack-specific rule files
([`springboot-rules.md`](springboot-rules.md),
[`angular-rules.md`](angular-rules.md),
[`postgresql-rules.md`](postgresql-rules.md)) and
[`production-rules.md`](production-rules.md) add to — but never relax — these.

## Scope

- Governs all code, configuration, and documentation in the project regardless
  of language or framework.
- Applies to every agent (Business Analyst, Product Manager, Architect,
  Implementer, Reviewer/QA).

## Lifecycle stages

- All stages: Discovery, Product Definition, Design, Implementation, Review/QA,
  Release.

## Constraints

Each constraint is phrased so that compliance can be checked.

- [ ] Every code change traces to at least one Traceable ID recorded in
  [`../../docs/traceability/requirements.yml`](../../docs/traceability/requirements.yml).
- [ ] Every cross-file reference uses a repository-relative path; no absolute
  paths and no URL schemes for in-repo files.
- [ ] Every public function, class, or module has a single, stated
  responsibility (one reason to change).
- [ ] No function exceeds 50 logical lines; functions longer than that are
  refactored into smaller units.
- [ ] Cyclomatic complexity of any function is 10 or lower.
- [ ] No secret, credential, API key, or password appears in source files or in
  version control; secrets are read from environment/configuration only.
- [ ] Every externally reachable input is validated before use.
- [ ] Errors are handled explicitly; no empty catch blocks and no silently
  swallowed exceptions.
- [ ] Every new behavior is covered by at least one automated test, and a
  corresponding `QA` ID is recorded.
- [ ] Naming uses full English words; abbreviations are limited to well-known
  domain terms.
- [ ] Code is formatted by the project's configured formatter/linter and passes
  with zero errors before merge.
- [ ] Dependencies are pinned to explicit versions; no floating/unpinned
  dependency ranges in committed lockfiles.
- [ ] Commits are scoped to a single logical change and reference the relevant
  Traceable ID(s).
