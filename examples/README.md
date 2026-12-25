# Runnable NestJS examples

The three before/after applications show a failing behavior and a minimal correction using real NestJS HTTP boundaries. A separate [executable pattern catalog](design-patterns/README.md) covers all 19 catalog entries. These are learning fixtures, not production templates or proof that an agent skill works better.

From the repository root, with Node.js 22.12+:

```bash
npm ci
npm run test:fixtures
```

The runner compiles the TypeScript and verifies both sides: the intentionally faulty `before/` must fail the expected regression checks, while `after/` must pass. A broken fixture, unexpected failure, or passing faulty version fails the runner. No credentials or external services are needed. The slow example binds an ephemeral loopback port.

## Boolean query parsing

`boolean-query/` exposes `GET /items?includeArchived=false`. JavaScript's Boolean coercion treats the string `"false"` as truthy. The correction uses Nest's `DefaultValuePipe(false)` followed by `ParseBoolPipe` at the query boundary.

The seven HTTP checks cover omitted, true, false, and four invalid values. The contract is deliberately strict: only lowercase true/false are accepted when supplied. Five checks fail before the correction; all seven pass after it.

## Module boundary review

`module-boundary/` contains a wallet module, an internal storage provider, a public charge operation, and two consumers. The charge operation enforces a positive amount and a nonnegative balance. Checkout uses it correctly. Bulk charges use exported storage directly and bypass that invariant.

The correction changes the bulk consumer to call the public operation and removes storage from module exports. Merely exporting a provider is not the finding: the unsafe consumer and bypassed invariant supply the evidence. The healthy checkout is a negative control. Each of the three HTTP tests starts a fresh app so a failed charge cannot contaminate another test.

## Slow local API

`slow-api/` serves a fixed quote containing `[one, two, one, two]`. A local catalog delays each reply by 30 ms. Before the correction, four requests run sequentially. Afterward, request-local deduplication fetches the two unique items concurrently and reconstructs the original ordered response.

The fixed two-unique-item workload bounds concurrency at two. If this becomes user-defined input, add explicit input bounds and a worker limit rather than assuming unrestricted `Promise.all` is safe. The example preserves a one-second upstream timeout and the non-leaking 502 error contract. It does not introduce a cross-request cache.

Tests check response equality/order, request count, maximum concurrency, request-local freshness, and upstream failure handling. The runner records actual elapsed time in `evals/.runs/fixtures.json`. Latency is illustrative local evidence, not a CI threshold or a production claim; request count and correctness are deterministic gates.

For a repeatable five-sample benchmark, the [evaluation guide](../evals/README.md) explains the controlled agent workspace and benchmark command.

## Four-axis boundary proofs

Run npm run test:boundaries for the [focused examples](four-axis/README.md): library/school consumers sharing authentication, provider visibility and Symbol identity failures, notification abstract-class wiring without inheritance, inventory adapter conformance, HTTP enhancer traces, schema/domain validation, and project-specific import rules. Sixteen deterministic checks exercise healthy and deliberately broken controls. They do not prove production authentication, persistence, transport parity or agent compliance.

Both slow-API variants now validate successful external JSON at runtime and project only public fields. Fourteen checks per variant include malformed JSON, null/array/missing/wrong-typed values, invalid prices, mismatched identity, extra-field isolation and the existing performance/failure contracts. The before variant remains deliberately slow, with exactly its two expected performance failures.

## Eight skill workflows

The three before/after fixtures cover HTTP contracts. The [pattern examples](design-patterns/README.md) add executable object collaboration, provider wiring, and application reliability contracts through `npm run test:patterns`. Audit workflows still require evidence from the target repository before reaching a finding.

| Skill | Example request | Evidence and stopping point |
| --- | --- | --- |
| [Professional Engineering](../skills/nestjs-professional-software-engineering/SKILL.md) | Add strict `includeArchived` parsing to an existing NestJS 11 endpoint. | Inspect the installed Nest version and route contract, then run the [boolean-query fixture](#boolean-query-parsing). Reject invalid query values and preserve the omitted-value default. |
| [Architecture Principles](../skills/nestjs-architecture-principles/SKILL.md) | Review a wallet module where bulk checkout writes through exported storage. | Trace providers, exports, and both consumers. The [module-boundary fixture](#module-boundary-review) shows the bypass and its healthy negative control; route writes through the exported wallet operation and keep storage private. |
| [OOP and Design Patterns](../skills/nestjs-oop-design-patterns/SKILL.md) | Select a pattern for an observed variation and prove its behavior. | Use the [19 pattern examples](design-patterns/README.md) for syntax, Nest wiring, and contracts. The [wallet fixture](#module-boundary-review) also shows when a direct invariant-owning operation is enough. |
| [Features and Performance](../skills/nestjs-features-performance/SKILL.md) | Reduce repeated catalog work on a quote endpoint without changing its response. | Measure a fixed local workload, retain order and failure behavior, and bound concurrency. The [slow API fixture](#slow-local-api) separates deterministic call-count checks from illustrative elapsed time. |
| [Code Audit](../skills/nestjs-code-audit/SKILL.md) | Audit only `src/payments` and report verified issues. | Establish the repo root, scope, instructions, versions, and safe checks. Run `node "<skill-dir>/scripts/collect-quality-evidence.mjs" --root "$PWD" --scope src/payments --run` from the target repository, where `<skill-dir>` is the installed skill folder; report evidence and limitations without edits. |
| [Feature Audit](../skills/nestjs-feature-audit/SKILL.md) | Compare refunds on `main` with its documented roadmap. | Confirm a concrete roadmap exists before evaluating it. Pin one branch revision, map every roadmap item to source/tests/runtime evidence, and report implemented items, gaps, legacy, bugs, and blockers without fixing them. |
| [Upgrade Roadmap](../skills/nestjs-upgrade-roadmap/SKILL.md) | Plan the move of a payments API from NestJS 11 to 12. | Read the lockfile and every Node.js version, build the package matrix with its source and date, and settle blocked packages first. Stop after the staged roadmap; change no file until the user asks for a stage. |
| [Git Commit and PR](../skills/nestjs-git-commit-pr-message/SKILL.md) | Commit only the verified docs change; do not push. | Inspect branch and complete diff; stage explicit paths; inspect the staged diff and scan it for secrets/generated output; run relevant checks; commit locally and confirm clean scoped status. Never infer push or deployment permission. |

The Nest module behavior above follows the official [Modules](https://docs.nestjs.com/modules) and [Providers](https://docs.nestjs.com/providers) contracts. For an actual repository task, use that repository's installed version and instructions as the authority. The [Git documentation](https://git-scm.com/docs/git-add) describes explicit-path staging; inspect the staged patch with `git diff --cached` before committing.

## Operations, dependency injection, and performance contracts

Run `npm run test:runtime` for [17 focused runtime checks](runtime-contracts/README.md): configuration rejection, allowlisted logging, awaited startup/cleanup, constructor tokens, substitutable query ports, scope identities, cache expiry and failures, bounded database query requests, and lazy-module limitations. These examples require no external services and make no production latency or zero-downtime claims. The [research matrix](../docs/research/runtime-contracts.md) covers upstream categories 10, 2, and 5 and records the other seven as backlog.

## Processing and concurrency

Run `npm run test:processing` for [11 processing checks](processing/README.md): bounded parallel calls, a fixed worker thread pool that refuses work when full, a batched stream export, and shutdown with requests in progress. These examples hold work in memory, so it is lost on a restart.

## Bounded collection selection

Run `npm run test:fixtures` for the [15 collection checks](collections/README.md): indexed joins, membership, first-match duplicates, request order, fresh output ownership, early output limits, runtime validation, parser byte limits and public response projection. Index construction has a cost; these tests establish behavior, not faster production latency.

## NestJS 12 and TypeScript 6

The examples run on NestJS 12.7.6 and TypeScript 6.0.3, and stay CommonJS.

- `examples/tsconfig.json` uses `"module": "nodenext"`. TypeScript 6 rejects the former `"moduleResolution": "node"` as deprecated. The output is still CommonJS because `package.json` sets no `"type"`; it loads the ESM-only NestJS packages through `require(esm)`.
- The move from 11.2.7 needed no change to an example or a test. The collection, boolean-query, module-boundary and slow-api applications returned the same status, headers and body on both versions for 44 valid, invalid, cross-site and unknown-route requests. For `slow-api` that comparison covers failed upstream calls only; its contract tests cover success.
- CSRF protection, security headers and `errorCode` are opt-in in NestJS 12. These examples do not enable them, so do not read them as a secure default setup.
- The repository needs Node.js 22.12 or later. NestJS 12 also runs on 20.19, but its `file-type` dependency declares Node.js 22 or later.
