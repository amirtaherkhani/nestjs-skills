---
name: nestjs-upgrade-roadmap
description: 'Plans a NestJS major upgrade as a staged roadmap: a read-only project inventory, a package version matrix, and stages with done-criteria, risks and rollback. Use when asked to plan, scope, estimate or sequence a move between NestJS majors, to check whether installed packages support a target NestJS version, to find upgrade blockers, or to order Node.js, TypeScript and package updates. It writes a plan and changes nothing in the project unless the user asks for a stage to be carried out. For version-specific facts, running nest upgrade, or fixing behavior after an upgrade, use nestjs-features-performance. For a feature measured against an existing roadmap, use nestjs-feature-audit. When other skills also apply, reconcile ownership before mutation.'
license: Apache-2.0
compatibility: 'Requires read access to a NestJS repository. Reading package versions and official release notes requires network access.'
metadata:
  author: amirtaherkhani
  version: '1.0.0'
---

# NestJS Upgrade Roadmap

Turn "can we move to the next NestJS major?" into a plan the team can stop, resume and roll back. A major upgrade moves the runtime, the toolchain and every framework package together, so find the blockers before the first change.

## Pre-execution conflict guard

Before editing files or running any state-changing command, reconcile active instructions. Read-only inspection may continue.

### Prerequisites

Identify the application or workspace to upgrade, the installed NestJS major and the target major. Read repository instructions, the lockfile, runtime and deployment configuration, and tests. Preserve user changes. Read other active skills only when their decisions overlap.

### Primary ownership

This skill owns the inventory, the version matrix, and the order, done-criteria and rollback of the stages. When installed and relevant, coordinate with:

- `nestjs-features-performance`: version-specific upgrade facts, running `nest upgrade`, and runtime behavior.
- `nestjs-professional-software-engineering`: carrying out a stage and verifying it.
- `nestjs-architecture-principles`: module, dependency, data, and transaction boundaries.
- `nestjs-oop-design-patterns`: object responsibilities, invariants, and patterns.
- `nestjs-code-audit`: read-only quality evidence and deduplicated reporting.
- `nestjs-feature-audit`: branch-specific roadmap gate and feature reporting.
- `nestjs-git-commit-pr-message`: authorized Git publication and CI follow-up.

These are decision boundaries, not required dependencies. Retain domain ownership when handing work to another workflow.

### Conflict test

Check for a different target version, an upgrade already in progress, a package pinned for a stated reason, or two sources that disagree about a version. Resolve using explicit user intent, repository contracts, verified runtime constraints, then the narrowest owner. If a material conflict remains, stop before mutation and ask for the smallest missing decision.

## Plan only

- Do not edit files, install packages, run `nest upgrade`, or create branches while planning. Return the roadmap in the reply; write it to a file only when the user asks for one.
- A request to plan does not approve a stage. A request to carry out a stage approves that stage only.
- Never choose a replacement package for the user. Show the options and what each one costs.

## Workflow

1. **Set the target.** Use the major the user named. If none was named, read the latest stable release from the registry and say that you assumed it. Plan one major at a time unless the official guide for the target says that skipping is supported.
2. **Take the inventory.** Follow [inventory.md](references/inventory.md). Mark what you could not read as unknown.
3. **Get the version facts.** Use the first source that is available, and name it in the roadmap:
   - the installed `nestjs-features-performance` skill, when it covers the target major;
   - otherwise the official [migration guide](https://docs.nestjs.com/migration-guide) and [release notes](https://github.com/nestjs/nest/releases), with the date you read them.

   Without either source, leave the version-specific items as unknown. Do not fill them in from memory.
4. **Build the matrix.** Follow [version-matrix.md](references/version-matrix.md). Settle every blocked package before ordering the stages.
5. **Write the roadmap.** Follow [roadmap-template.md](references/roadmap-template.md). Leave out stages with no work and say why.
6. **Stop and hand over.** Name the first stage and the decisions the user must make. Wait for the request to start.

## Carry out a stage

When the user asks for a stage:

1. Check that the earlier stages meet their done-criteria. If one does not, say so and stop.
2. Take the inventory of the affected packages again. Versions may have moved since the plan was written.
3. Hand the change to the owner named above. If that skill is not installed, follow the project's own workflow and the official guide.
4. Run the stage's check command and report the result. Do not start the next stage.

## Load references by task

| Task | Load |
| --- | --- |
| Read versions, runtimes, module format, tests and deployment without changing anything | [inventory.md](references/inventory.md) |
| Decide whether each package supports the target, find the Node.js floor, or handle a blocked package | [version-matrix.md](references/version-matrix.md) |
| Order the stages and write done-criteria, risks, rollback and checks | [roadmap-template.md](references/roadmap-template.md) |

## Expected response

- **Verdict**: ready, ready after named work, or blocked, with the reason in one sentence.
- **Sources**: where the version facts came from and when they were read.
- **Inventory**: installed versions and unknowns.
- **Version matrix**: one row for each package that matters.
- **Stages**: each with done-criteria, risks, rollback and a check command.
- **Decisions for you**: choices that only the user can make.

Say plainly that nothing was changed, and what was not checked. A plan is not proof that the upgrade works.
