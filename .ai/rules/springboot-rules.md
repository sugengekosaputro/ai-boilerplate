# Spring Boot Rules

Backend conventions for the **Spring Boot** stack. These rules build on
[`engineering-principles.md`](engineering-principles.md) and defer all database
conventions to [`postgresql-rules.md`](postgresql-rules.md).

## Scope

- Governs all backend code under `backend/springboot-app/`.
- Covers layered architecture, dependency injection, Spring Data JPA, Bean
  Validation, and configuration management.
- Owns `BE` Traceable IDs at the implementation stage.

## Lifecycle stages

- Primary: Implementation.
- Secondary: Design (the Architect references these rules when shaping the
  backend), Review/QA (the Reviewer verifies compliance).

## Constraints

### Layered architecture

- [ ] Code is organized into distinct layers: `controller` (web), `service`
  (business logic), `repository` (data access), and `domain`/`model` (entities
  and value objects).
- [ ] Controllers contain no business logic; they only validate/translate
  requests and delegate to services.
- [ ] Repositories are accessed only from the service layer, never directly from
  controllers.
- [ ] Domain entities are not returned directly from controllers; requests and
  responses use dedicated DTO types.
- [ ] Dependencies point inward only (controller → service → repository); no
  layer depends on a layer above it.

### Dependency injection

- [ ] Dependencies are injected via constructor injection; field injection
  (`@Autowired` on fields) is not used.
- [ ] Injected collaborator fields are declared `final`.
- [ ] Beans are defined explicitly via stereotype annotations (`@Service`,
  `@Repository`, `@RestController`, `@Component`) or `@Bean` methods; no
  manual `new` instantiation of injectable collaborators.

### Spring Data JPA

- [ ] Persistence access goes through Spring Data JPA repository interfaces; no
  hand-written JDBC in the service layer.
- [ ] Methods that modify data are annotated `@Transactional`; read-only query
  methods are annotated `@Transactional(readOnly = true)`.
- [ ] Collection associations are fetched lazily by default; eager fetching is
  used only with explicit justification.
- [ ] Queries that can return large result sets accept a `Pageable` and return a
  `Page`; unbounded `findAll()` on large tables is prohibited.
- [ ] Schema changes are applied through versioned migrations (see
  [`postgresql-rules.md`](postgresql-rules.md)); `spring.jpa.hibernate.ddl-auto`
  is never set to `create`, `create-drop`, or `update` in any non-local profile.

### Bean Validation

- [ ] Request DTOs declare Bean Validation constraints (`@NotNull`, `@NotBlank`,
  `@Email`, `@Size`, etc.) and controller parameters are annotated `@Valid`.
- [ ] Validation failures produce a `400 Bad Request` with a structured error
  body; they are not allowed to surface as `500`.
- [ ] Cross-field or domain validation that Bean Validation cannot express is
  enforced in the service layer.

### Configuration management

- [ ] Configuration is externalized in `application.yml`/`application.properties`
  and bound to typed `@ConfigurationProperties` classes; no magic literals for
  configurable values in code.
- [ ] Environment-specific values are provided via Spring profiles and/or
  environment variables; secrets are never committed (see
  [`engineering-principles.md`](engineering-principles.md)).
- [ ] Each configuration property has a sensible documented default or is
  validated as required at startup.

## Swap this file for another backend stack

This file is the **single backend rules file** wired into the boilerplate.
A Consumer using a different backend stack replaces it as follows, preserving the
same scope and structure:

1. Create a new rules file named for your stack, e.g. `nestjs-rules.md` or
   `django-rules.md`, in this `rules/` directory.
2. Keep the same three top-level headers — **Scope**, **Lifecycle stages**,
   **Constraints** — and the same constraint *categories* mapped to your stack's
   equivalents:
   - Layered architecture → your stack's module/layer convention.
   - Dependency injection → your stack's DI/IoC mechanism (or composition root).
   - Spring Data JPA → your stack's ORM/data-access library.
   - Bean Validation → your stack's request-validation mechanism.
   - Configuration management → your stack's config/secret handling.
3. Phrase every constraint as a **verifiable statement** (a reviewer can check
   pass/fail), not a vague preference.
4. Keep the reference to [`postgresql-rules.md`](postgresql-rules.md) (or swap it
   too if you change databases — see the swap note in that file).
5. Update references to the backend rules file in
   [`../../README.md`](../../README.md) and the Agent Entrypoints so the new file
   is the one agents load.
6. Delete this `springboot-rules.md` (or mark it superseded) so exactly one
   backend rules file remains the source of truth.
