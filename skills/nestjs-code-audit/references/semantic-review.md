# Standalone Semantic Review

Use these lanes when reviewing a NestJS repository. Optional architecture, OOP, and runtime skills can deepen a relevant lane; their absence does not block this audit. Confirm framework behavior against the target's installed version and official documentation.

## Architecture: trace a consumer, not just exports

Follow controller/message entry → application operation → storage/external adapter and Nest imports/providers/exports. Ask who owns each write and transaction. An exported storage provider is not automatically a defect: show a consumer bypassing a public operation and the concrete invariant, authorization, consistency, or change boundary it evades. A broad export with no harmful call path is a review candidate, not a confirmed bug.

Healthy control: a consumer calls the owning module's public operation, which enforces the invariant and performs the write. Do not demand a port, CQRS, separate service, or Clean Architecture layer when the existing direct design protects the contract. Confirm cycles from imports/wiring, not folder names or `forwardRef` alone.

## Object design: locate the policy

Read callers and public operations. Find invariants enforced inconsistently, hidden dependencies, unrelated reasons to change, or real interchangeable behavior. Trace at least one failing/unsafe path before proposing a pattern. File length, a `switch`, plain objects, and constructor injection are not defects by themselves. One boundary leak must not become separate architecture and OOP findings.

## Runtime and security: check boundary behavior

Trace input through actual pipes/DTO transformation, guards, handlers, filters, and response mapping. Query strings arrive as strings: Boolean coercion treats the string `"false"` as truthy. Verify omitted, true, false, and invalid values over HTTP using the repository's contract; do not assume a type annotation parses input. Inspect authentication separately from resource/tenant authorization.

Check retry/idempotency and transaction effects together. Validate timeouts, resource bounds, shutdown, and failure contracts from code and safe evidence. Never run live load, migration, external-service, or shared-database checks merely to complete a report.

## NestJS 12: check the resolved version, then the behavior

Read the installed `@nestjs/core` version from the lockfile, not the range in `package.json`. Defaults change in 12.x minors, so `^12.0.0` does not say which behavior runs. For a repository on or moving to NestJS 12, look for:

- a runtime below Node.js 20.19 or 22.12 in the container image, CI or `engines`; Jest needs Node.js 24.9 or later to load the ESM-only packages;
- `@nestjs/core` and the platform packages resolved to different versions;
- a `schema` option on `@Body()` or `@Query()` with no `StandardSchemaValidationPipe` bound: the input is not validated;
- a TCP microservice without `host` in a container: since 12.5 it listens on localhost only;
- an `exceptionFactory` that reads `error.target`, which is `undefined` by default since 12.2;
- a subclass constructor that dropped its parent's `@Optional()`;
- removed APIs: Terminus `HealthIndicator` and `HealthCheckError`, `subscriptions-transport-ws`, and the `nats` package;
- `@nestjs/platform-ws` below 12.7.6, which lacks the latest `ws` denial-of-service fixes in the 2026-12-22 release notes. Check newer advisories too.

Not findings by themselves: a CommonJS application, Jest, ESLint, `class-validator` or a webpack build on NestJS 12. They remain supported, although the CLI webpack options are deprecated. The absence of `@nestjs/observe`, `errorCode` or `enableCsrfProtection()` is also not a finding. Report missing CSRF defense only when browsers send credentials automatically and no equivalent control exists. Sources: the official [migration guide](https://docs.nestjs.com/migration-guide) and [release notes](https://github.com/nestjs/nest/releases).

## Performance: measurement before conclusions

Trace dependency calls and request counts, then measure a controlled workload when authorized. Repeated sequential I/O can suggest a hypothesis, not a measured latency claim. Compare the same inputs and environment before/after, preserve response ordering/equality and failure handling, and bound concurrency. Request-local deduplication differs from cross-request caching: stale data and authorization keys require separate justification.

## Evidence and negative controls

Report file/line and call-path evidence, impact, smallest remedy, and validation. Separate a known tool failure from a semantic finding. Mark unrun checks and uncertain performance/security claims as needing verification. Record healthy controls actually observed, and do not flag them simply because they resemble the seeded problem.

Sources: [Nest modules](https://docs.nestjs.com/modules), [pipes](https://docs.nestjs.com/pipes), and [testing](https://docs.nestjs.com/fundamentals/testing).
