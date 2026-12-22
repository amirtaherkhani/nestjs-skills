# NestJS 12 Migration

Use this when a repository moves from NestJS 11 to 12, or between 12.x minors. The main risk is not the compiler: several defaults change at runtime while the build stays green.

Version facts here were read on 2026-12-22, when 12.7.6 was the latest release. Refresh them with `npm view @nestjs/core version`, the official [migration guide](https://docs.nestjs.com/migration-guide) and the [release notes](https://github.com/nestjs/nest/releases) before relying on them.

## Check the floors first

| Need | Minimum |
| --- | --- |
| Run a NestJS 12 application | Node.js 20.19, or 22.12 on the 22.x line; 21.x is not supported |
| `nest new`, `nest generate`, `nest upgrade` | Node.js 22.22.3, 24.15, or 26; not 23.x or 25.x |
| `@nestjs/cli` and `@nestjs/schematics` 12 | TypeScript 6 |
| Jest with the NestJS 12 packages | Node.js 24.9 and the `--experimental-vm-modules` flag |

- Check every place that runs Node.js: local, CI, the container base image and serverless. Production can meet the runtime floor while CI fails the CLI or Jest floor.
- `@nestjs/core` declares only `>= 20`, so an install that succeeds does not prove the runtime is supported.
- AWS Lambda turns `require(esm)` off by default on its Node.js 20, 22 and 24 runtimes. A CommonJS application there needs `NODE_OPTIONS=--experimental-require-module`.
- A project older than v11 moves one major at a time. `nest upgrade` does not run on it.

## ESM packages do not force an ESM application

The core packages ship as ESM only. A CommonJS application loads them through `require(esm)` and may stay CommonJS. Treat a module-format change as a separate, optional change with its own review, not as part of the upgrade.

- Review custom bundling, bootstrapping scripts and test runners that assume CommonJS packages.
- In a CommonJS application, `@nestjs/axios` loads the ESM build of `axios` while your own import loads the CommonJS build. Use `axios.isAxiosError(error)` instead of `instanceof AxiosError`, set defaults in `HttpModule.register()`, and add interceptors on `httpService.axiosRef`.

## Run the upgrade

1. Record a green baseline on v11: build, unit and e2e tests, startup, and `app.close()`.
2. Update a global CLI yourself (`npm i -g @nestjs/cli@latest`). `nest upgrade` changes only the local dependency, and the command ships with the CLI.
3. Run `nest upgrade --dry-run` and read the whole report. It separates changes applied, items to review and actions required.
4. Run `nest upgrade` on a clean branch, then handle the items below.
5. Check the resolved versions in the lockfile. The command writes ranges such as `^12.0.0`. Update `@nestjs/core` and the platform packages together, as the release notes ask.

The command updates recognized `@nestjs/*` packages, TypeScript, Jest and Joi, and migrates `nest-cli.json` webpack options, the GraphQL `playground` and subscription transport, `nats` imports and `@nestjs/config` validation options.

### What `nest upgrade` leaves to you

| Area | Work that remains |
| --- | --- |
| Module format and tooling | It never moves a project to ESM, Vitest or oxlint. That is by design, not a failure. |
| `tsconfig` | TypeScript 6 needs an explicit `rootDir` and `types`, rejects `baseUrl` unless `ignoreDeprecations` is set, and turns `strict` on by default. The command reports these as actions for you. |
| Unrecognized `@nestjs/*` packages | Reported only. Check each package's `peerDependencies`. |
| Lifecycle hooks | Order can change between dependent providers. See [feature-selection.md](feature-selection.md). |
| Terminus | `HealthIndicator` and `HealthCheckError` are removed. Move custom indicators to `HealthIndicatorService`. |
| Fastify plugins | `@fastify/static` and `@fastify/multipart` must be v10. `setHeaders` receives the reply, and `saveRequestFiles()` returns `{ files }`. |
| NATS | Custom deserializers receive the full message; read it with `msg.json()`. |
| GraphQL subscriptions | `graphql-ws` uses a different wire protocol, so clients must change in step with the server. |
| Constructor injection | A subclass that redeclares its constructor must repeat `@Optional()`, or a missing dependency fails startup with `UnknownDependenciesException`. |
| Logs | `ConsoleLogger` attaches plain objects to the same entry. See [observability-sre.md](observability-sre.md). |

## Changed defaults after 12.0

NestJS changes defaults in 12.x minors too. A caret range or a lockfile refresh can bring them in without a major bump, so read the notable changes of every minor crossed. The changes most likely to affect a working service:

| Since | Change | Who is affected |
| --- | --- | --- |
| 12.2 | `ValidationPipe` sets `validationError.target` to `false` | An `exceptionFactory` that reads `error.target` |
| 12.2 | An array or a primitive sent for a validated class gets `400` | Clients that relied on lenient input |
| 12.2 | `FileTypeValidator` matches a string type to its end (`font/woff` no longer accepts `font/woff2`) | Upload routes |
| 12.2 | A global enhancer that the injector failed to instantiate stops startup | Applications with a guard or pipe that was silently broken |
| 12.5 | A TCP microservice with an empty or unset `host` listens on localhost | Containers: set `host: '0.0.0.0'` |
| 12.5 | `WsAdapter` accepts messages up to 1 MB (was 100 MB); TCP `maxBufferSize` is 16 Mi characters (was 128 Mi) | Large messages |
| 12.5 | Multipart requests are limited to 1000 parts on Express and `NodeAdapter` | Large forms |
| 12.5 | A `SyntaxError` or `URIError` without a 400 status, such as one thrown by middleware, gets `500` instead of `400` on Express and `NodeAdapter` | Error contracts and alerts |
| 12.6 | A gRPC server with `gracefulShutdown` cancels calls still running after 10 seconds | Long streams: raise `gracePeriod` |
| 12.7 | Upload field names nest at most 5 levels (was 32) | Deeply nested form fields |
| 12.7 | `FileTypeValidator` without a `fileType` rejects every file | Routes that were accepting every file |
| 12.7 | `ParseFilePipe` passes `FileFieldsInterceptor()` files to validators one at a time | Custom validators that read files by field name |
| 12.7 | `exclude('*x/status')` no longer exempts `/api/status` under a global prefix | Middleware exclusions: add `'status'` |
| 12.7 | A store set with `AsyncLocalStorage#enterWith()` in an enhancer or handler no longer outlives the request | Request or tenant context that leaked and seemed to work |
| 12.7 | Fastify `listen()` with an empty host uses localhost | Containers that pass an empty host variable |

12.1, 12.3 and 12.4 mainly add features, and their notes have no "Notable changes" section. This table is a selection, not the full list: microservice transports have many more entries, so read the notes for each transport in use.

Patch level matters as well:

- 12.7.0 has regressions fixed later: responses cut off behind middleware that replaces `res.end()` (12.7.1), gateway filters without message data (12.7.2) and about 25–30% more CPU per request on a plain JSON route (12.7.4). Do not stop at 12.7.0.
- 12.7.5 and 12.7.6 update `ws` for denial-of-service advisories. Services on `@nestjs/platform-ws` should be on 12.7.6 or later.

## New capabilities are separate decisions

These are opt-in. Adopt each one for its own reason after the upgrade is stable, so a regression has one possible cause.

| Capability | From | Guidance |
| --- | --- | --- |
| Standard Schema parameters and response serialization | 12.0 | [api-design.md](api-design.md); `ValidationPipe` stays supported |
| `errorCode` on HTTP exceptions | 12.0 | [error-taxonomy-contracts.md](error-taxonomy-contracts.md) |
| `@nestjs/observe` | 12.0 docs; the SDK also accepts v11 | [observability-sre.md](observability-sre.md) |
| `routeConflictPolicy` and `routeResolutionStrategy` | 12.0 | Start with `shadow: 'warn'`. With `'error'`, a later patch that detects more conflicts can stop startup. |
| CSRF protection and security headers | 12.1 | [security.md](security.md) |
| `NodeAdapter` | 12.3 | [performance-diagnosis.md](performance-diagnosis.md) |

## Verify the upgrade

- Run type checking, unit tests and e2e tests on the exact Node.js version of production, with the same HTTP adapter.
- Compare the error bodies and validation bodies that clients depend on, before and after.
- Start the built artifact in its real container and connect from outside it. This catches the localhost defaults.
- Exercise uploads, WebSockets, each microservice transport, health checks and a real `SIGTERM`.
- Watch log parsing and alert rules after the rollout, since log records change shape.
- Keep the v11 artifact deployable. Avoid shipping a data migration in the same release, so rollback stays a redeploy.

A green suite proves only the paths it covers. For this page, the `nest upgrade` report was reproduced as a dry run on a generated v11 project, and the `@Optional()`, `validationError.target` and logger behavior on 12.7.6. The other rows come from the official migration guide, CLI page and release notes and were not run here.
