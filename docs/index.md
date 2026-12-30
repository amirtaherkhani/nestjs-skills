---
layout: home

hero:
  name: NestJS Skills
  text: Better boundaries. Better decisions.
  tagline: Eight focused skills that implement, audit, and publish software with project-aware syntax, deliberate NestJS boundaries, safe runtime behavior, and evidence-backed verification.
  image:
    src: /skills/scene-home.svg
    alt: The NS mark on top of three connected modules. A hand plugs in the last one.
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Explore concepts
      link: /concepts/request-lifecycle
    - theme: alt
      text: Browse rules
      link: /rules/

features:
  - icon:
      src: /skills/wide-git-publication.svg
      alt: ''
      width: 1200
      height: 526
      wrap: true
    title: Git Publication
    details: Stage intentionally, scan for secrets, write accurate commits and PRs, push safely, and verify CI or GitHub Pages.
    link: /reference/git-publication/
  - icon:
      src: /skills/scene-professional-engineering.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Professional Engineering
    details: Inspect the project, choose clear version-compatible syntax, implement the smallest coherent change, and verify the result.
    link: /reference/professional-engineering/
  - icon:
      src: /skills/scene-code-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Code Audit
    details: Run read-only syntax, TypeScript, lint, architecture, design, security, testing, and runtime checks and receive one evidence-backed report.
    link: /reference/code-audit/
  - icon:
      src: /skills/scene-feature-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Feature Audit
    details: Compare one feature at a stable branch revision with its documented roadmap and expose gaps, legacy paths, bugs, and blockers.
    link: /guide/feature-audit
  - icon:
      src: /skills/scene-architecture.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Architecture & Principles
    details: Choose the smallest architecture that protects real boundaries—from cohesive feature modules to deliberate distributed services.
    link: /reference/architecture/
  - icon:
      src: /skills/scene-oop-patterns.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: OOP & Design Patterns
    details: Apply SOLID and patterns as diagnostic tools for observed change pressure, not as decoration or folder-tree ceremony.
    link: /reference/oop-patterns/
  - icon:
      src: /skills/scene-features-performance.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Features & Performance
    details: Put behavior in the right lifecycle, design safe error contracts, ship immutable releases, operate from live evidence, and scale safely.
    link: /reference/features-performance/
  - icon:
      src: /skills/scene-upgrade-roadmap.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Upgrade Roadmap
    details: Plan a NestJS major upgrade from installed versions and package blockers, in stages that each have a check and a way back.
    link: /reference/upgrade-roadmap/
---

<div class="home-content">

<ModuleRow />

<section class="part">

## What is NestJS Skills?

NestJS Skills is an open-source collection of eight Agent Skills for coding agents such as Claude Code and Codex. The skills help agents understand NestJS projects, make focused engineering and architecture changes, audit code, and verify runtime behavior.

</section>

<section class="part part-route">
<div class="part-head">

## Route work to the right skill

Use Professional Engineering to coordinate implementation and Git Publication after verification. Code Audit reviews repository quality; Feature Audit measures one branch-specific feature against its roadmap.

</div>

<div class="route-grid">
  <a class="route-card" href="./reference/git-publication/">
    <strong>Publication</strong>
    <span>Staging scope, secret scanning, commits, pushes, PRs, changelogs, CI, releases, and GitHub Pages.</span>
  </a>
  <a class="route-card" href="./reference/professional-engineering/">
    <strong>Implementation</strong>
    <span>Project inspection, idiomatic syntax, safe syntactic sugar, focused changes, tests, and verification.</span>
  </a>
  <a class="route-card" href="./guide/feature-audit">
    <strong>Roadmap status</strong>
    <span>Target revision, roadmap gate, traceability, implementation gaps, legacy paths, bugs, and blockers.</span>
  </a>
  <a class="route-card" href="./guide/choose-a-skill#architecture--principles">
    <strong>System shape</strong>
    <span>Module ownership, architecture level, dependency direction, transactions, and service boundaries.</span>
  </a>
  <a class="route-card" href="./guide/choose-a-skill#oop--design-patterns">
    <strong>Object collaboration</strong>
    <span>Responsibilities, invariants, SOLID, object roles, code smells, and design-pattern selection.</span>
  </a>
  <a class="route-card" href="./guide/choose-a-skill#features--performance">
    <strong>Runtime behavior</strong>
    <span>Request lifecycle, error contracts, APIs, queues, caching, observability, bottlenecks, reliability, and scale.</span>
  </a>
  <a class="route-card" href="./guide/choose-a-skill#upgrade-roadmap">
    <strong>Major upgrades</strong>
    <span>Installed versions, package blockers, Node.js floors, stage order, done-criteria, and rollback.</span>
  </a>
</div>

</section>

<section class="part part-model" data-seen>

## One coherent engineering model

The skills share the same defaults: inspect the actual repository, preserve explicit contracts, prefer the least complex safe design, keep policy separate from volatile infrastructure, and verify outcomes with tests or measurements. Their scopes overlap at intentional handoff points—not through contradictory ownership.

<div class="sequence">
<div class="sequence-picture" data-seen aria-hidden="true"></div>

::: tip A practical sequence
For a large change, use Professional Engineering to coordinate the work: decide the system boundary first, design the collaborating objects second, then choose the NestJS runtime features and verification that implement it.
:::

</div>
</section>

<div class="install-strip" data-drift>
<div class="wall" aria-hidden="true"></div>
<div>

<h2>Install the collection</h2>

<p>The open Agent Skills format works with Claude Code, Codex, and compatible harnesses. Browse the collection on <a href="https://www.skills.sh/amirtaherkhani/nestjs-skills">Skills.sh</a> or individual listings on <a href="https://www.agensi.io/skills/nestjs-skills-professional-software-engineering">Agensi.io</a> and <a href="https://skillstore.io/skills/amirtaherkhani-nestjs-professional-software-engineering">Skillstore</a>. Each source has its own install route; see <a href="./guide/getting-started#published-marketplace-listings">Getting Started</a>.</p>

</div>

```bash
npx skills add amirtaherkhani/nestjs-skills
```

<MotionSwitch />
</div>

</div>
