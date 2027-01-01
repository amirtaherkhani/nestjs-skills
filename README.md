<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/readme-cover-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme/readme-cover-light.svg">
  <img src="docs/assets/readme/readme-cover-light.svg" width="100%" alt="NestJS Skills. Better boundaries. Better decisions. Beside the words, the NS mark sits on top of three connected modules and a hand plugs in the last one.">
</picture>

# NestJS Skills

**Thoughtful engineering guidance for agents that work on real NestJS codebases.**

Build, audit, refactor, scale, and publish with clear ownership, without turning every project into accidental architecture.

[Quick start](#quick-start) · [Documentation](https://amirtaherkhani.github.io/nestjs-skills/) · [Getting started](https://amirtaherkhani.github.io/nestjs-skills/guide/getting-started) · [Choose a skill](https://amirtaherkhani.github.io/nestjs-skills/guide/choose-a-skill) · [Feature audit](https://amirtaherkhani.github.io/nestjs-skills/guide/feature-audit) · [Rules reference](https://amirtaherkhani.github.io/nestjs-skills/rules/)

<p>
  <a href="https://github.com/amirtaherkhani/nestjs-skills/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/amirtaherkhani/nestjs-skills/validate.yml?branch=main&amp;style=flat-square&amp;label=validate&amp;labelColor=3D3D3A" alt="Validation status"></a>
  <a href="https://github.com/amirtaherkhani/nestjs-skills/actions/workflows/deploy-pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/amirtaherkhani/nestjs-skills/deploy-pages.yml?branch=main&amp;style=flat-square&amp;label=docs&amp;labelColor=3D3D3A" alt="Documentation deployment status"></a>
  <a href="https://github.com/amirtaherkhani/nestjs-skills/releases/latest"><img src="https://img.shields.io/github/v/release/amirtaherkhani/nestjs-skills?display_name=tag&amp;style=flat-square&amp;label=release&amp;labelColor=3D3D3A&amp;color=AE5F46" alt="Latest release"></a>
  <a href="https://agentskills.io/specification"><img src="https://img.shields.io/badge/Agent_Skills-open_standard-AE5F46?style=flat-square&amp;labelColor=3D3D3A" alt="Agent Skills open standard"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-AE5F46?style=flat-square&amp;labelColor=3D3D3A" alt="Apache 2.0 License"></a>
</p>

## What is this?

This repository contains **eight focused Agent Skills** for Claude Code, Codex, and other clients that support the [Agent Skills open standard](https://agentskills.io/specification).

Each skill owns a distinct engineering decision. Together they help an agent inspect the actual repository, choose the smallest safe design, resolve conflicting instructions before mutation, and verify outcomes with evidence.

> [!NOTE]
> These skills do not force Clean Architecture, CQRS, repositories, microservices, Kubernetes, or design patterns into every project. The repository and its real constraints come first.

**Latest release:** [`v2.14.0`](https://github.com/amirtaherkhani/nestjs-skills/releases/tag/v2.14.0) lets the drawings on the documentation site draw their lines once, and keeps them complete for readers who asked for less motion. See the [changelog](CHANGELOG.md) for changes and verification limits.

## Pick the right skill

Each card says when to reach for the skill. Its name opens the full instructions.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/nestjs-professional-software-engineering/SKILL.md"><img src="docs/public/skills/scene-professional-engineering.svg" width="100%" alt=""></a>
      <h3>Professional Engineering</h3>
      <p><a href="skills/nestjs-professional-software-engineering/SKILL.md"><code>nestjs-professional-software-engineering</code></a></p>
      <p>Implement a NestJS feature, fix, refactor, API, or library using clear version-compatible syntax and proportionate verification</p>
    </td>
    <td width="50%" valign="top">
      <a href="skills/nestjs-architecture-principles/SKILL.md"><img src="docs/public/skills/scene-architecture.svg" width="100%" alt=""></a>
      <h3>Architecture &amp; Principles</h3>
      <p><a href="skills/nestjs-architecture-principles/SKILL.md"><code>nestjs-architecture-principles</code></a></p>
      <p>Decide module, capability, dependency, data, transaction, ORM, or service boundaries</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/nestjs-oop-design-patterns/SKILL.md"><img src="docs/public/skills/scene-oop-patterns.svg" width="100%" alt=""></a>
      <h3>OOP &amp; Design Patterns</h3>
      <p><a href="skills/nestjs-oop-design-patterns/SKILL.md"><code>nestjs-oop-design-patterns</code></a></p>
      <p>Improve responsibilities, invariants, SOLID trade-offs, test seams, or pattern selection without over-engineering</p>
    </td>
    <td width="50%" valign="top">
      <a href="skills/nestjs-features-performance/SKILL.md"><img src="docs/public/skills/scene-features-performance.svg" width="100%" alt=""></a>
      <h3>Features &amp; Performance</h3>
      <p><a href="skills/nestjs-features-performance/SKILL.md"><code>nestjs-features-performance</code></a></p>
      <p>Design errors, security, APIs, queues, caching, observability, delivery, performance, reliability, or scale</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/nestjs-code-audit/SKILL.md"><img src="docs/public/skills/scene-code-audit.svg" width="100%" alt=""></a>
      <h3>Code Audit</h3>
      <p><a href="skills/nestjs-code-audit/SKILL.md"><code>nestjs-code-audit</code></a></p>
      <p>Audit a whole NestJS repository for static and semantic problems without modifying it</p>
    </td>
    <td width="50%" valign="top">
      <a href="skills/nestjs-feature-audit/SKILL.md"><img src="docs/public/skills/scene-feature-audit.svg" width="100%" alt=""></a>
      <h3>Feature Audit</h3>
      <p><a href="skills/nestjs-feature-audit/SKILL.md"><code>nestjs-feature-audit</code></a></p>
      <p>Compare one feature on a named branch with its documented roadmap and classify implementation, gaps, legacy code, bugs, and blockers</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="skills/nestjs-upgrade-roadmap/SKILL.md"><img src="docs/public/skills/scene-upgrade-roadmap.svg" width="100%" alt=""></a>
      <h3>Upgrade Roadmap</h3>
      <p><a href="skills/nestjs-upgrade-roadmap/SKILL.md"><code>nestjs-upgrade-roadmap</code></a></p>
      <p>Plan a NestJS major upgrade: installed versions, package blockers, and stages with rollback, without changing the project</p>
    </td>
    <td width="50%" valign="top">
      <a href="skills/nestjs-git-commit-pr-message/SKILL.md"><img src="docs/public/skills/scene-git-publication.svg" width="100%" alt=""></a>
      <h3>Git Publication</h3>
      <p><a href="skills/nestjs-git-commit-pr-message/SKILL.md"><code>nestjs-git-commit-pr-message</code></a></p>
      <p>Stage NestJS changes intentionally, scan for secrets, write commits and PRs, push safely, and follow CI or GitHub Pages</p>
    </td>
  </tr>
</table>

### How they fit together

A feature usually passes through five skills, in this order:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/readme-path-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme/readme-path-light.svg">
  <img src="docs/assets/readme/readme-path-light.svg" width="100%" alt="Five skill drawings joined by one line: Professional Engineering, Architecture, Object Design, Runtime and Git Publication.">
</picture>

| Workflow | Recommended path |
| --- | --- |
| Build or change a feature | Professional Engineering → Architecture → Object Design → Runtime → Git Publication |
| Review the whole codebase | Code Audit → one deduplicated, evidence-backed report |
| Validate a feature roadmap | Feature Audit → one branch-specific roadmap traceability report |
| Diagnose a focused problem | Start with the narrowest owning skill; add another only when the decision crosses boundaries |

Every skill carries a **pre-execution conflict guard**. If two active skills want incompatible file changes, commands, contracts, or architecture, the agent assigns one owner or stops for clarification before mutation.

## Quick start

### 1. Install the collection

```bash
npx skills add amirtaherkhani/nestjs-skills
```

<details>
<summary><strong>Install one skill for Claude Code and Codex</strong></summary>

```bash
npx skills add amirtaherkhani/nestjs-skills \
  --skill nestjs-professional-software-engineering \
  --agent claude-code \
  --agent codex
```

</details>

<details>
<summary><strong>Preview available skills without installing</strong></summary>

```bash
npx skills add amirtaherkhani/nestjs-skills --list
```

</details>

The CLI installs project skills into the client-specific location, including `.claude/skills/` for Claude Code and `.agents/skills/` for Codex. Add `--global` for a user-level installation.

<details>
<summary><strong>Coming from version 1? Two skills were renamed</strong></summary>

`professional-software-engineering` is now `nestjs-professional-software-engineering`, and `git-commit-pr-message` is now `nestjs-git-commit-pr-message`. Reinstall the renamed skills and update explicit commands so every skill in this NestJS collection uses the `nestjs-` prefix.

</details>

### Find NestJS Skills in marketplaces

Each link opens a published collection or skill listing. The marketplaces have different install flows:

| Marketplace | Listing and install path |
| --- | --- |
| <a href="https://www.skills.sh/amirtaherkhani/nestjs-skills"><img src="docs/assets/marketplaces/skills-sh.png" width="28" alt=""><br><strong>Skills.sh</strong></a> | Browse the NestJS Skills collection. Install with the Skills CLI command above, or choose one skill with `--skill`. |
| <a href="https://www.agensi.io/skills/nestjs-skills-professional-software-engineering"><img src="docs/assets/marketplaces/agensi.png" width="28" alt=""><br><strong>Agensi.io</strong></a> | Browse individual skill listings. Select **Download Free** on a listing, then follow its agent-specific folder instructions. |
| <a href="https://skillstore.io/skills/amirtaherkhani-nestjs-professional-software-engineering"><img src="docs/assets/marketplaces/skillstore.svg" width="28" alt=""><br><strong>Skillstore</strong></a> | Browse individual skill listings. Use the listing’s **Ask an Agent**, **CLI**, or **Manual** install choice and follow its instructions. |

See [public listings and posts](docs/guide/publications.md) for publication links and their verification status.

We write on [Hashnode](https://nestjs-skills.hashnode.dev) about NestJS, practical backend and software engineering, and how NestJS Skills applies these topics in AI-assisted development. Read [Finding a business rule bypass in a NestJS module](https://nestjs-skills.hashnode.dev/finding-a-business-rule-bypass-in-a-nestjs-module) for an example; the publication index above has the detailed listings.

The Skills CLI command above installs from this GitHub repository; it is separate from Agensi’s ZIP download and Skillstore’s listing-level install choices. See all [marketplace listings and install paths](docs/guide/getting-started.md#published-marketplace-listings).

### 2. Invoke a skill

The descriptions support automatic activation. You can also invoke a skill explicitly:

| Claude Code | Codex |
| --- | --- |
| `/nestjs-professional-software-engineering` | `$nestjs-professional-software-engineering` |
| `/nestjs-code-audit` | `$nestjs-code-audit` |
| `/nestjs-feature-audit` | `$nestjs-feature-audit` |
| `/nestjs-git-commit-pr-message` | `$nestjs-git-commit-pr-message` |

### 3. Ask naturally

```text
Implement this feature using the clearest syntax supported by the current
project. Preserve the public API and run the relevant checks.
```

## Copy-ready requests

| Goal | Example request |
| --- | --- |
| Implement | “Implement this feature using the clearest syntax supported by the current project, then verify it.” |
| Audit | “Audit this NestJS repository and return one evidence-backed report without changing code.” |
| Validate roadmap | “Audit the payments feature on `main` against its documented roadmap and report implemented, missing, legacy, bug, and blocker items.” |
| Architecture | “Review this module graph and recommend the smallest change that removes the cycle.” |
| Refactor | “Refactor this provider using SOLID and a pattern only if the observed variation justifies it.” |
| Performance | “Trace this slow endpoint, identify the limiting resource, and propose a measured fix.” |
| Publish | “Commit and push this verified change, open a draft PR, and report the matching CI and Pages status.” |

### Read-only audit actions

A read-only audit turns TypeScript, lint, architecture, design, security, testing, and production evidence into one prioritized report.

```text
$nestjs-code-audit
$nestjs-code-audit full src/payments
$nestjs-code-audit static
$nestjs-code-audit security src/auth
```

Code Audit includes its own [semantic review guide](skills/nestjs-code-audit/references/semantic-review.md); sibling skills are optional.

The audit collector uses installed local ESLint and `tsc --noEmit` checks only. It does not install dependencies, fix files, run migrations, build images, or deploy.

### Feature roadmap audit

```text
$nestjs-feature-audit "payments"
$nestjs-feature-audit "payments" --branch "release/2026-q3"
```

Feature Audit safely prepares the target branch, requires a clear roadmap in `docs/` or supplied by the user, and stops before code comparison when that roadmap is missing. It never treats audit findings as authorization to implement fixes.

See the [Feature Audit workflow guide](https://amirtaherkhani.github.io/nestjs-skills/guide/feature-audit) for roadmap eligibility, branch-safety behavior, evidence classification, and the required report format.

The optional Codex compatibility prompt accepts `/prompts:audit_feature payments on branch release/2026-q3`. Bare `/audit_feature` is supported only when the active client already routes that command to the installed skill.

> [!TIP]
> Codex CLI/IDE can also expose the deprecated custom-prompt alias `/prompts:nestjs-audit`. See the [audit guide](https://amirtaherkhani.github.io/nestjs-skills/guide/getting-started#audit-a-current-project). Bare custom commands such as `/Nestjs audit` are not supported.

## Runnable examples and evaluation

| What you can run | What it covers |
| --- | --- |
| [Three executable NestJS examples](examples/README.md)<br>`npm run test:fixtures` | Strict boolean query parsing, a module-boundary invariant bypass with a healthy control, and a measured local HTTP optimization. The run verifies the intentionally failing inputs and the corrected behavior. |
| [Collection examples](examples/collections/README.md)<br>`npm run test:fixtures` | 15 checks for collection semantics and bounded HTTP processing |
| [Operations, DI and performance examples](examples/runtime-contracts/README.md)<br>`npm run test:runtime` | 17 checks, from configuration rejection to awaited startup and cleanup |
| [Processing and concurrency examples](examples/processing/README.md)<br>`npm run test:processing` | 11 checks, from bounded parallel calls to a worker thread pool that refuses work when full |
| [Design-pattern catalog](skills/nestjs-oop-design-patterns/references/pattern-catalog.md)<br>`npm run test:patterns` | Practical examples for all 19 entries, with Nest wiring, tradeoffs, and behavioral tests. The run compiles and tests the documentation's code blocks. |

All of them are included in `npm test`. The [research mapping](docs/research/runtime-contracts.md) records scope, provenance and limitations, and the [scenario guide](examples/design-patterns/README.md) explains the in-memory adapters and other teaching limits.

The [opt-in evaluation harness](evals/README.md) prepares three tasks × two skill versions in fresh contexts, records actual CLI usage when available, and keeps fixture correctness separate from agent impact. Ordinary CI never invokes a model. [Initial pilot status](evals/reports/2026-10-04-pilot.md): the CLI was blocked before a model turn, so no agent-quality or token-savings claim is established.

## Optional project rules

This repository includes ready-to-adapt engineering rules for both clients:

- [Codex `AGENTS.md`](integrations/codex/AGENTS.md)
- [Claude Code `CLAUDE.md`](integrations/claude/CLAUDE.md)

From this repository checkout:

```bash
# Codex
cp integrations/codex/AGENTS.md ./AGENTS.md

# Claude Code
cp integrations/claude/CLAUDE.md ./CLAUDE.md
```

> [!IMPORTANT]
> Merge these templates into an existing rules file instead of overwriting project-specific instructions.

<details>
<summary><strong>Engineering principles behind the collection</strong></summary>

- **Progressive disclosure:** compact `SKILL.md` instructions route to focused references only when needed.
- **Context before rules:** inspect the repository, installed versions, transport, persistence, tests, and runtime before prescribing.
- **Architecture ladder:** start with cohesive feature modules; add layers, ports, CQRS, or services only when real pressure earns the cost.
- **Syntax from evidence:** prefer repository conventions, installed types, official documentation, and focused experiments over fashionable syntax.
- **Safe syntactic sugar:** reduce real ceremony without hiding I/O, state, authorization, transactions, costs, or failures.
- **Framework-aware OOP:** use Nest modules and providers as real boundaries; do not recreate the framework lifecycle.
- **Stable error contracts:** keep application failure meaning separate from HTTP, GraphQL, RPC, gRPC, WebSocket, or worker representations.
- **Measure before optimizing:** distinguish event-loop, database, network, memory, and capacity bottlenecks before selecting a remedy.
- **Production-aware delivery:** verify built artifacts, effective configuration, live state, health, telemetry, drain, rollout, and rollback.
- **Intentional publication:** protect unrelated work, scan staged content, and perform only explicitly authorized Git/GitHub actions.

</details>

<details>
<summary><strong>Validate or contribute locally</strong></summary>

Install dependencies and run the full repository suite:

```bash
npm install
npm test
npx skills add . --list
```

Run individual workflows:

```bash
npm run validate
npm run test:audit
npm run test:fixtures
npm run test:patterns
npm run test:eval
npm run docs:build
npm run docs:dev
```

The validator checks frontmatter, naming, descriptions, cross-skill handoffs, references, evaluation JSON, client metadata, and recommended skill size. The documentation build generates the complete website reference directly from canonical skill sources.

See [CONTRIBUTING.md](CONTRIBUTING.md) for authoring rules and [SOURCES.md](SOURCES.md) for research and attribution.

</details>

---

**Built for deliberate NestJS engineering, not architecture theater.**

[Read the docs](https://amirtaherkhani.github.io/nestjs-skills/) · [Contribute](CONTRIBUTING.md) · [Sources](SOURCES.md) · [Apache License 2.0](LICENSE)
