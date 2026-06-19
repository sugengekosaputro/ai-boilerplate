# Angular Rules

Frontend conventions for the **Angular** stack. These rules build on
[`engineering-principles.md`](engineering-principles.md).

## Scope

- Governs all frontend code under `frontend/angular-app/`.
- Covers component structure, state and data access, typing, and styling.
- Owns `FE` Traceable IDs at the implementation stage.

## Lifecycle stages

- Primary: Implementation.
- Secondary: Design (UI/component contracts), Review/QA (compliance checks).

## Constraints

- [ ] Components are organized by feature module; shared UI lives in a dedicated
  shared module.
- [ ] Components contain presentation logic only; business logic and HTTP calls
  live in injectable services.
- [ ] HTTP access goes through Angular's `HttpClient` inside services; no `fetch`
  or `XMLHttpRequest` calls directly in components.
- [ ] TypeScript `strict` mode is enabled and the build passes with zero type
  errors; the `any` type is not used except with a documented justification.
- [ ] Observable subscriptions created in a component are unsubscribed on
  destroy (via `async` pipe, `takeUntilDestroyed`, or explicit teardown); no
  leaked subscriptions.
- [ ] Component inputs and outputs are explicitly typed; outputs use
  `EventEmitter` with a declared payload type.
- [ ] Forms use typed reactive forms (`FormGroup`/`FormControl`) with validators;
  template-driven forms are limited to trivial cases.
- [ ] User-facing strings are externalized for i18n where the project requires
  localization.
- [ ] Each component has at least one unit test (`*.spec.ts`) covering its core
  rendering/behavior, with a corresponding `QA` ID recorded.
- [ ] Routing uses lazy-loaded feature modules for routes that are not needed at
  initial load.
- [ ] Styles are scoped per component (default view encapsulation); global
  styles are confined to the global stylesheet.
