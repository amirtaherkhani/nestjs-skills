---
title: NestJS Skills
description: NestJS Skills réunit huit Agent Skills open source pour Claude Code et Codex. Elles accompagnent l’ingénierie NestJS, l’architecture, les audits de code et les performances.
layout: home

hero:
  name: NestJS Skills
  text: Des frontières claires. De meilleurs choix.
  tagline: Huit compétences pratiques pour comprendre un projet, concevoir une architecture NestJS, améliorer le code et publier en toute sécurité, avec des vérifications fondées sur des preuves.
  image:
    src: /skills/scene-home.svg
    alt: Le logo NS au-dessus de trois modules reliés. Une main branche le dernier.
  actions:
    - theme: brand
      text: Premiers pas
      link: /fr/guide/getting-started
    - theme: alt
      text: Explorer les concepts
      link: /concepts/request-lifecycle
    - theme: alt
      text: Parcourir les règles
      link: /rules/

features:
  - icon:
      src: /skills/wide-git-publication.svg
      alt: ''
      width: 1200
      height: 526
      wrap: true
    title: Publication Git
    details: Préparez uniquement les changements voulus, recherchez les secrets et publiez commits, demandes de fusion et versions avec soin.
    link: /reference/git-publication/
  - icon:
      src: /skills/scene-professional-engineering.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Ingénierie logicielle
    details: Comprenez le projet, choisissez une syntaxe adaptée et vérifiez le plus petit changement cohérent.
    link: /reference/professional-engineering/
  - icon:
      src: /skills/scene-code-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Audit de code
    details: Des analyses en lecture seule, étayées par des preuves, sur la qualité, l’architecture, la sécurité et l’exécution.
    link: /reference/code-audit/
  - icon:
      src: /skills/scene-feature-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Audit de fonctionnalité
    details: Comparez une fonctionnalité à sa feuille de route documentée et repérez les écarts ou les blocages.
    link: /reference/feature-audit/
  - icon:
      src: /skills/scene-architecture.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Architecture et principes
    details: Choisissez des frontières de modules et une architecture adaptées aux besoins réels.
    link: /reference/architecture/
  - icon:
      src: /skills/scene-oop-patterns.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Conception orientée objet
    details: Clarifiez les responsabilités, les principes SOLID et les modèles sans ajouter de complexité inutile.
    link: /reference/oop-patterns/
  - icon:
      src: /skills/scene-features-performance.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Fonctionnalités et performances
    details: Améliorez le cycle des requêtes, les contrats d’erreur, l’observabilité et la montée en charge à partir de mesures.
    link: /reference/features-performance/
  - icon:
      src: /skills/scene-upgrade-roadmap.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: Feuille de route de mise à niveau
    details: Planifiez une mise à niveau majeure de NestJS par étapes, avec les paquets bloquants, une vérification et un retour arrière.
    link: /reference/upgrade-roadmap/
---

<div class="home-content">

<ModuleRow />

<section class="part">

## Qu’est-ce que NestJS Skills ?

NestJS Skills est une collection open source de huit Agent Skills pour les assistants de programmation comme Claude Code et Codex. Ces compétences les aident à comprendre un projet NestJS, à apporter des changements ciblés, à examiner la qualité du code et à vérifier le comportement à l’exécution.

</section>

<section class="part">

## Par où commencer ?

Le [guide de démarrage](./guide/getting-started) explique comment installer la collection et choisir une compétence. Les guides techniques détaillés restent en anglais ; chaque carte mène directement au guide correspondant.

</section>

<section class="part part-model" data-seen>

## Une démarche d’ingénierie cohérente

Les compétences partagent les mêmes principes : examiner le dépôt réel, respecter les contrats existants, choisir la solution sûre la plus simple et vérifier le résultat par des tests ou des mesures. Chacune a un périmètre précis et passe le relais lorsque le travail l’exige.

<div class="sequence">
<div class="sequence-picture" data-seen aria-hidden="true"></div>

::: tip Un ordre pratique
Pour un changement important, commencez par clarifier les frontières du système, puis les responsabilités des objets, et enfin les fonctions NestJS et les vérifications nécessaires.
:::

</div>
</section>

<div class="install-strip" data-drift>
<div class="wall" aria-hidden="true"></div>
<div>

## Installer la collection

Le format ouvert Agent Skills fonctionne avec Claude Code, Codex et les outils compatibles.

Consultez le [guide de démarrage](./guide/getting-started) pour installer un seul skill et découvrir les commandes utiles.

</div>

```bash
npx skills add amirtaherkhani/nestjs-skills
```

<MotionSwitch />
</div>

</div>
