# Changelog

User-visible changes to NestJS Skills are recorded here. The collection uses semantic versioning; individual skill metadata versions may differ from the collection version.

## [Unreleased]

## [2.15.0] - 2027-01-02

### Added

- Each of the six concept pages on the docs site opens with its own drawing, in the color of the skill that owns the topic. The lines draw once, and the drawing is complete at once with reduced motion or without JavaScript (#75).
- Each concept page has its own share image, made from the same drawing (#75).
- `npm test` fails when a concept page lacks its banner, alt text, line drawing or share image (#75).

### Fixed

- `scripts/build-cover.mjs` makes wide titles a little smaller, so a word such as "Dependency" no longer runs into the picture (#75).

### Verification limits

- The pages were checked in Chrome only, with emulated phone sizes and emulated reduced motion, not in Safari, Firefox or on a real phone. Existing share images were not built again. Skill content and skill versions are unchanged.

## [2.14.0] - 2027-01-01

### Added

- The drawings on the docs site draw their lines once, then stay still: the home page picture, the eight skill cards when they come on screen, and the banner of each skill page. With reduced motion, or without JavaScript, every drawing is complete at once (#72).
- `npm run docs:lines` adds the line drawing to a new or changed cover, and `npm test` fails when a cover lacks it or its reduced-motion fallback (#72).
- `scripts/build-cover.mjs` builds share, social, article and release covers from the project's own drawings, logo, colors and fonts (#72).
- The wide logo for light and dark surfaces, four more wallpapers, and samples of a release image, an article cover and a GitHub social preview (#72).

### Verification limits

- The drawings were checked in Chrome only, with emulated phone sizes and emulated reduced motion, not in Safari, Firefox or on a real phone. Printing the home page before scrolling shows the unseen cards without their lines. Skill content and skill versions are unchanged.

## [2.13.3] - 2026-12-30

### Changed

- The README has the look of the documentation site: a new cover for light and dark mode, a card with its own drawing for each skill, one picture of the order the skills work in, and headings without emoji. Install commands and marketplace links are unchanged (#70).
- The runnable examples in the README are a table, and the version 2 rename note is folded under "Quick start" (#70).

### Removed

- The animated terminal preview in the README, with the script and the `npm run preview:gif` command that made it (#70).

### Verification limits

- The README was not checked on a real phone. Skill content and skill versions are unchanged.

## [2.13.2] - 2026-12-30

### Fixed

- Two long titles on the Japanese home page break between words in narrow windows, not inside a word (#68).

### Verification limits

- The fix was not checked in a real browser when this section was written. Skill content and skill versions are unchanged.

## [2.13.1] - 2026-12-30

### Fixed

- The install command on the docs home page is no longer cut off in windows between 960 and 1279 px wide, in all five languages (#66).
- Persian pages: the sidebar, logo, page outline and footer of the guides stand on the correct side, the search word no longer touches its shortcut badge, and the line through the modules on the home page draws from right to left (#66).
- Japanese titles break between phrases, not inside words. Browsers that do not know phrases keep each word whole where it fits (#66).
- The Persian, Simplified Chinese and Japanese footers name the Apache 2.0 license, not MIT (#66).

### Verification limits

- The fixes were not checked in a real browser when this section was written. Skill content and skill versions are unchanged.

## [2.13.0] - 2026-12-30

### Added

- A drawing for each of the eight skills: on its home page card, as a banner on its reference page and in its own share image (#64).
- Quiet motion on the home page, with a button that stops it and remembers the choice. Nothing moves for readers who ask for less motion, and every page is complete without scripts (#64).

### Changed

- The documentation site has a new design in all five languages, light and dark: paper colors, new typefaces served by the site itself, and a new home page layout (#64).
- The logo is a painted NS mark on a pale circle. The logo files keep their names, so existing links to them show the new mark (#64).
- The site-wide share image no longer names a number of skills (#64).
- Home page cards are one link as a whole, without a separate link line (#64).

### Verification limits

- The layout and the motion were not checked in a real browser when this section was written. Skill content and skill versions are unchanged.

## [2.12.2] - 2026-12-26

### Fixed

- The heading and intro text on the docs home page no longer run into the logo in windows between 960 and 1151 px wide, in all five languages (#62).

### Verification limits

- The layout was checked in Chromium only, in a local build. Skill content and skill versions are unchanged.

## [2.12.1] - 2026-12-26

### Fixed

- The Persian, French, Japanese and Simplified Chinese home pages show the same eight card icons as the English home page (#60).
- The docs sidebar links six guides it left out: Queue workers, NestJS 12 migration, Enhancer composition, Processing & concurrency, Module contracts and Project profile (#60).

### Verification limits

- The pages and links were checked in a local build, not on the live site. Skill content and skill versions are unchanged.

## [2.12.0] - 2026-12-25

### Added

- `nestjs-upgrade-roadmap` `1.0.0`, the eighth skill. It plans a NestJS major upgrade: a read-only inventory, a package version matrix with peer ranges and Node.js floors, and stages with done-criteria, risks, rollback and a check command. It changes nothing in a project unless the user asks for a stage (#54).
- Seven written evaluation scenarios for the new skill: plan only, incompatible package, one major at a time, implementation handoff, no lockfile, missing sibling skill, and a Node.js floor set by tools (#54).

### Changed

- Every existing skill names the new skill in its handoffs. Features and Performance keeps the NestJS 12 facts and running `nest upgrade`, and sends staged plans to the new skill (#54).
- Updated Features and Performance to `1.9.0`, Architecture Principles and OOP Design Patterns to `1.3.1`, Code Audit and Feature Audit to `1.1.1`, Git Commit and Pull Request to `2.0.3`, and Professional Software Engineering to `2.2.1`.

### Verification limits

- The new scenarios have not been run through the evaluation runner, and no real application was upgraded with a roadmap from this skill.

## [2.11.0] - 2026-12-25

### Added

- A processing and concurrency reference in Features and Performance. It starts from the work (waits on I/O, uses CPU, or must survive a restart) and gives the limit, cancellation and shutdown of async I/O, bounded concurrency, streams, worker thread pools, child processes and queues (#33).
- Runnable NestJS 12 examples in `examples/processing`: bounded parallel calls, a fixed worker thread pool and a batched stream export, with 11 checks through `npm run test:processing` (#33).
- Two written evaluation scenarios, an unbounded import and work lost on a restart, and stricter expectations for the CPU scenario (#33).

### Changed

- Updated Features and Performance to `1.8.0`. The other skills are unchanged.

### Verification limits

- The shutdown results were reproduced on NestJS 12.7.6 with Express, Fastify and `NodeAdapter`. Child process guidance comes from the official documentation and has no example.
- Speed and memory limits were not measured, and the new scenarios have not been run through the evaluation runner.

## [2.10.0] - 2026-12-25

### Changed

- The runnable examples, their tests and new evaluation workspaces now use NestJS 12.7.6 and TypeScript 6.0.3, up from 11.2.7 and 5.9.3. They stay CommonJS and compile with `"module": "nodenext"` (#53).
- Working in this repository now needs Node.js 22.12 or later, up from 20. Installing and using the skills is unaffected (#53).

No skill changed, so the skill versions stay the same.

### Verification limits

- The examples and their tests needed no code change. 44 responses from the collection, boolean-query, module-boundary and slow-api applications were compared between 11.2.7 and 12.7.6 and were identical; for `slow-api` this covers failed upstream calls only.
- The exact Node.js 22.12.0 floor was not run. Evaluation results recorded before this version used NestJS 11.2.7.

## [2.9.0] - 2026-12-22

### Added

- A NestJS 12 migration reference in Features and Performance: Node.js, TypeScript and Jest floors, ESM packages with CommonJS applications, what `nest upgrade` leaves to you, defaults that changed from 12.2 to 12.7, and how to verify the upgrade (#23).
- Guidance for the built-in CSRF protection and security headers, `errorCode`, structured logging params and `@nestjs/observe` (#23).
- NestJS 12 checks in Code Audit and Feature Audit, container changes in Architecture, constructor inheritance and Terminus indicators in OOP and Design Patterns, and project shapes (ESM or CommonJS, Vitest or Jest, oxlint, Rspack) in Professional Software Engineering (#23).
- Seven written evaluation scenarios for this guidance (#23).

### Changed

- Updated Features and Performance to `1.7.0`, Architecture to `1.3.0`, OOP and Design Patterns to `1.3.0`, Professional Software Engineering to `2.2.0`, Code Audit to `1.1.0` and Feature Audit to `1.1.0`. Git Commit and PR Message is unchanged.

### Verification limits

- CSRF responses, default security headers, `errorCode`, schema validation, `validationError.target`, `@Optional()` inheritance and logger output were reproduced on NestJS 12.7.6. `nest new` and a `nest upgrade` dry run were reproduced with the CLI. The other statements come from the official documentation and release notes.
- The repository's own examples still use NestJS 11.2.7, and the new scenarios have not been run through the evaluation runner.

## [2.8.0] - 2026-12-18

### Added

- HTTP adapter guidance in Features and Performance now compares `ExpressAdapter`, `NodeAdapter` and `FastifyAdapter`, with the behavior differences to check before a migration. The official docs recommend `NodeAdapter` from NestJS 12.3. One written evaluation scenario covers it (#13).

### Changed

- Links to ten NestJS documentation pages that moved out of `/techniques/` and `/recipes/terminus` now use their current addresses in the skills, research notes and example READMEs (#13).
- Updated Features and Performance to `1.6.0`, Architecture to `1.2.3`, and OOP and Design Patterns to `1.2.1`; the other skill versions are unchanged.

### Verification limits

- The adapter differences come from the official documentation source. They were not reproduced in a running application, and the new scenario has not been run through the evaluation runner.

## [2.7.0] - 2026-12-12

### Added

- Six skill-selection evaluation cases with plain prompts that name no skill: whole-repository code audit versus roadmap feature audit, review only versus review and fix, and architecture versus runtime performance. Each states the lead skill, the optional handoff and whether edits are allowed (#31).

### Changed

- The descriptions of Code Audit, Feature Audit, Architecture, Features and Performance, and Professional Software Engineering now name the sibling skill to use for the nearest request they do not own, and Professional Software Engineering reviews changes rather than whole repositories (#31).
- The skill selection guide lists Code Audit in its routing matrix and says to start with the one skill that owns the request (#31).
- Updated Code Audit to `1.0.5`, Feature Audit to `1.0.3`, Architecture to `1.2.2`, Features and Performance to `1.5.4`, and Professional Software Engineering to `2.1.2`; the other skill versions are unchanged.

### Verification limits

- The new cases are written scenarios. They have not been run through the evaluation runner, so they do not show that agents now pick skills more accurately.

## [2.6.0] - 2026-12-12

### Added

- A BullMQ worker reference in Features and Performance for projects that already use `@nestjs/bullmq`: package-correct `WorkerHost` processors, at-least-once redelivery and stalled jobs, why a custom `jobId` stops deduplicating once retention removes the earlier job, `UnrecoverableError` for terminal failures, retention and Redis requirements, producer versus worker connection behavior, and shutdown hooks with the termination grace period. One written evaluation scenario covers it.
- A weekly topic candidates table in the research backlog, seeded from a topic search on 2026-11-13.
- Lifecycle hook order guidance in Features and Performance: the module-by-module order the official docs define, that no order is defined between providers of one module, how to make a startup dependency explicit, and the NestJS 12 change to hook order by component hierarchy level with an upgrade check. One written evaluation scenario covers it.
- Guard-versus-middleware guidance in the Features and Performance security reference: authentication and authorization decided in path-matched middleware can be skipped when Nest's middleware matcher and the HTTP router read a URL differently, as the Fastify adapter advisories show. The reference moves the decision to a deny-by-default guard, keeps middleware for credential parsing and correlation, and lists the bypass shapes to test. One written evaluation scenario covers it.
- Standard Schema parameter guidance in the Features and Performance API design reference for NestJS 12: the `schema` option on parameter decorators does nothing until `StandardSchemaValidationPipe` is bound, `ValidationPipe` ignores the schema and still validates a decorated class type, the schema decides unknown fields, path and query values need coercing schemas, custom decorators are skipped by default, and the 400 messages differ from class-validator's. One written evaluation scenario covers it.

### Fixed

- The Code Audit collector command now works when copied as written: run it from the audited repository with the script's full path, `node "<skill-dir>/scripts/collect-quality-evidence.mjs" --root "$PWD" --run`. Both earlier forms failed, one with "No package.json" and one with "Cannot find module". A regression test runs the documented command from `SKILL.md` and `examples/README.md` on a local fixture (#30).

### Changed

- Issue labels are grouped by prefix (`kind:`, `status:`, `priority:`, `area:`, `source:`, `skill:`, `resolution:`, `pr:`) and defined in `.github/labels.json`, which a `Labels` workflow applies on merge (#28). A style guide in `.claude/rules/task-style.md` sets the format of issues, status comments, commits and rules files, and `/task` now picks the highest-priority ready issue first.
- An `Issue sync` workflow keeps issue status and skill labels in step with pull requests and the topic form (#26). It runs only for owners, members and collaborators, and `npm test` now checks its logic.
- GitHub issues replace the weekly routine as the task manager (#12): kind, status and skill labels, a topic issue form, a pull request template, a check that every pull request closes an issue, and the `/task` and `/scout` commands. The weekly topic table in the research backlog moved to issues #13 to #24, and the `/weekend` command was removed.
- Updated Features and Performance to `1.5.3` and Code Audit to `1.0.4`; the other skill versions are unchanged.

### Verification limits

- The BullMQ guidance comes from the official NestJS and BullMQ documentation and the `@nestjs/bullmq` source as read on 2026-11-13. This repository has no BullMQ or Redis dependency, so no example executes it; retry, stall recovery and shutdown behavior are not proven here. The evaluation scenario is a written prompt, not a completed evaluation.
- The reference does not compare or select a queue product. The decision matrix and executable evidence planned in the research backlog remain open.
- The lifecycle hook order guidance comes from the NestJS 12 migration guide and lifecycle events page as read on 2026-11-28. The guide does not define "component hierarchy level" in detail, so the guidance does not say which direction the order changes. The examples still run NestJS 11.2.7, so neither the v11 nor the v12 order between providers is executed here. The evaluation scenario is a written prompt, not a completed evaluation. Node.js floors, ESM and `nest upgrade` from the same guide are not covered by this change.
- The middleware bypass guidance comes from the official middleware and guards pages (docs source read 2026-12-05) and the `nestjs/nest` GitHub security advisories read through the GitHub API on 2026-12-05. NVD pages were not opened. No example in this repository runs the Fastify adapter or middleware, so neither the bypasses nor the claim that a guard covers every URL variant the router accepts is executed here; that claim rests on the documented guard order and the advisory workaround. Fixed versions are kept out of the skill on purpose and are not checked against the installed version of any project. The evaluation scenario is a written prompt, not a completed evaluation.
- The Standard Schema guidance comes from the official validation and pipes chapters and the NestJS 12 migration guide, read from the `master` branch of the docs repository on 2026-12-12 because the rendered pages did not return text, and from the `ValidationPipe` and `StandardSchemaValidationPipe` source on the `nestjs/nest` `master` branch the same day; the latest release tag then was v12.6.3, and no tag was compared. The examples still run NestJS 11.2.7 and the repository has no Zod dependency, so no example executes either pipe, the combined global registration, the error message format or the `z.infer` skip. Zod's unknown-key behavior is taken from the NestJS chapter, not from the Zod documentation. The configuration module's Standard Schema `validationSchema` and `StandardSchemaSerializerInterceptor` are not covered. The evaluation scenario is a written prompt, not a completed evaluation.

## [2.5.0] - 2026-10-16

### Added

- A bounded collection selection example with 15 deterministic checks for indexed joins, membership, first-match catalog duplicates, request order and repeated IDs, caller-owned inputs, fresh public output, runtime validation and parser byte limits.
- Operations, dependency injection and performance examples with 17 deterministic checks for configuration rejection, allowlisted logging, awaited startup and cleanup, constructor tokens and aliases, adapter substitution, provider scopes, cache expiry and failures, bounded query requests and lazy-module reuse.
- A research record mapping all 13 selected upstream rules in categories 10 (operations), 2 (dependency injection) and 5 (performance) to original examples, official sources and ownership across the seven existing skills. The other seven categories remain expansion backlog.
- `npm run test:runtime` in the full repository check, with the collection checks included in `npm run test:fixtures`.

### Changed

- Updated Architecture to `1.2.1`, Features and Performance to `1.4.1`, and Professional Engineering to `2.1.1`; the other skill versions are unchanged.
- Connected the new examples and research record from the public indexes and relevant architecture, API, deployment, performance and syntax references.

### Fixed

- Direct collection-selector calls reject limits outside 1 to 32, including fractional and non-finite values, so callers cannot bypass the output bound enforced by the HTTP route.

### Verification limits

- Examples target the existing NestJS 11.2.7 and TypeScript 5.9.3 lockfile without dependency upgrades. The collection uses a fixed server-owned catalog, and the runtime examples use local adapters and explicit application close; they do not prove real database plans, broker behavior, OS signal delivery, active-request draining or production authorization.
- The custom configuration and event-logging examples do not exercise ConfigModule or Nest bootstrap logging. The cache is process-local and single-key; lazy loading defers a provider graph in the same file, without proving deferred JavaScript loading.
- These deterministic contracts do not establish production speed, memory, agent-quality or token-savings improvements. Existing evaluation receipts remain historical.

## [2.4.0] - 2026-10-11

### Added

- Focused library, school, inventory and notification examples with 16 deterministic boundary checks: multi-consumer authentication, private-provider and token failures, behavioral adapter conformance, enhancer success/error paths, runtime validation, domain invariants and project-specific import rules.
- Module contract, enhancer composition and pre-scaffold project-profile guidance, with written evaluation scenarios. Internal static types, transport validation and domain invariants now have explicit decision guidance.
- `npm run test:boundaries` in the full repository check. The existing provider-lifetime example also proves the identity difference between `useExisting` and a separate `useClass` registration.

### Changed

- Updated Architecture and OOP skills to `1.2.0`, Features and Performance at `1.4.0`, and Professional Engineering at `2.1.0`; the other skill versions are unchanged.
- Connected new guidance to existing references and documented evidence limits without removing the established architecture or simple-CRUD controls.
- Added social footer navigation across all five locale entry pages since 2.3.0.

### Fixed

- Both slow-API variants validate successful external JSON at runtime, reject malformed shapes/values and mismatched identities, and project only public fields. Their 14 checks each preserve the isolated performance comparison and its two expected before-variant failures.
- Corrected abstract-class token wording: structurally compatible adapters need not inherit from the token class.
- Corrected global-filter wording: registration does not determine construction; a container-resolved singleton retains DI when passed to `useGlobalFilters()`.

### Verification limits

- New examples use in-memory/fixed teaching policies and Express HTTP; they do not prove production authentication, database isolation, transport parity or request-scoped global-filter behavior.
- Deterministic checks and written scenarios do not establish agent-quality or token-savings improvements. Existing pilot receipts remain historical; generator feasibility remains separate and no custom generator is implemented.

## [2.3.0] - 2026-10-07

### Added

- Practical TypeScript examples for all 19 design-pattern catalog entries, with Nest provider wiring, selection guidance, tradeoffs, and behavioral checks. Examples distinguish simple factory selection from GoF Factory Method, object decorators from Nest metadata decorators, and provider scope from a static Singleton.
- `npm run test:patterns`, which compiles the catalog's own code blocks and runs 26 behavioral tests, including transaction rollback, duplicate delivery, saga recovery, payment-timeout reconciliation, and concurrent outbox acknowledgements.
- Persian, French, Simplified Chinese, and Japanese home, Getting Started, and publication gateway pages alongside English, with localized metadata, reciprocal language links, sitemap alternates, and language switching.
- A public listing/article/post index, Hashnode links, marketplace installation guidance, and examples for all seven skill workflows.
- A backend research backlog and archived preliminary notes, explicitly separated from approved skill guidance.

### Changed

- Renamed the repository and collection to `nestjs-skills` / NestJS Skills, with updated installation commands, documentation links, and GitHub Pages base path. All seven individual skill names remain unchanged.
- Documentation now lives at <https://amirtaherkhani.github.io/nestjs-skills/>. GitHub repository URLs redirect after a rename; old project-site URLs do not.
- Updated the site branding, theme-aware logos, home icons, social assets, and localized homepage definitions.
- Expanded the full test command to cover executable patterns, localized documentation, accessible home icons, and marketplace links.
- Released OOP and Design Patterns as skill version `1.1.0` and Features and Performance as `1.3.3`, with their updated evaluation scenarios. The other five skill metadata versions are unchanged.

### Fixed

- Clarified strict boolean query parsing with `DefaultValuePipe` before `ParseBoolPipe`, including checks for omission, accepted strings, and invalid input.
- Corrected document direction during locale navigation, RTL menu anchoring, translated navigation labels, and closing the locale selector on outside interaction.

### Verification limits

- Pattern examples compile and run against the repository's pinned NestJS 11.2.7 and TypeScript 5.9.3. Database, outbox, and saga tests use in-memory adapters; they do not prove real database isolation, broker durability, or process-crash recovery. CSV/PDF previews and email/SMS examples return teaching strings.
- The research backlog is planned work, and archived notes remain preliminary. Full skill references remain in English; localized entry pages do not imply every reference has been translated.
- Fixture correctness does not establish agent-quality improvements or token savings. The earlier evaluation pilot limitations still apply.

## [2.2.0] - 2026-10-04

### Added

- Bundled semantic review guidance so Code Audit can review architecture, object design, runtime, and healthy controls without installing sibling skills.
- Three runnable, authored NestJS examples for strict boolean query parsing, a module-boundary invariant bypass with a healthy consumer, and a measured local HTTP optimization.
- Deterministic tests for faulty/reference fixture behavior, including invalid input, response order, request-local freshness, bounded concurrency, upstream timeout, and failure handling.
- An opt-in three-task, two-version evaluation runner with fresh workspaces, held-out contract checks, result schema, actual reported token fields, and reviewed behavior summaries. Ordinary CI makes no model calls.
- Contributor guidance, an examples/evaluation guide, and the feature-audit workflow guide added since v2.1.0.

### Changed

- Shortened the coordination sections in all seven skill entrypoints while retaining standalone ownership, version, read-only audit, roadmap, and publication guards.
- Made sibling skills optional guidance and clarified that an explicit audit-and-fix request authorizes a distinct implementation phase without redundant approval.
- Expanded `npm test` to verify the executable examples and evaluation harness as well as skill packaging, collector safety, and documentation.

### Fixed

- Preserved Feature Audit’s non-empty feature requirement and default to `main` only when no branch is named, with a packaging regression check.
- Aligned the feature-audit guides and Claude template with explicit authorization already supplied in an audit-and-fix request. Publication, deployment, and roadmap edits still require their own authorized scope.

### Verification limits

- The initial cloud CLI comparison was blocked before any model turn. It completed 0 of 6 planned runs and reported no token usage. No agent-quality, cost, or token-savings claim is established.
- Follow-up model runs can inherit ambient skill metadata or encounter sandbox restrictions on local HTTP checks. Results affected by those conditions are exploratory, not a clean causal comparison. No unreviewed follow-up metrics are included in this release.
- Example timing measurements describe a controlled local dependency, not production performance. The current [pilot report](evals/reports/2026-10-04-pilot.md) separates fixture correctness from agent impact.

## [2.1.0] - 2026-08-02

### Added

- The seventh skill, `nestjs-feature-audit`, for branch-specific roadmap validation with safe branch preparation and a hard documentation gate.
- Evidence-backed implemented, missing, legacy, and bug/blocker reporting, with integration into ownership guards, evaluations, client metadata, validation, and documentation.

Earlier release history is available in [GitHub Releases](https://github.com/amirtaherkhani/nestjs-skills/releases).

[Unreleased]: https://github.com/amirtaherkhani/nestjs-skills/compare/v2.5.0...HEAD
[2.5.0]: https://github.com/amirtaherkhani/nestjs-skills/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/amirtaherkhani/nestjs-skills/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/amirtaherkhani/nestjs-skills/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/amirtaherkhani/nestjs-skills/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/amirtaherkhani/nestjs-skills/releases/tag/v2.1.0
