---
title: NestJS Skills
description: NestJS Skills réunit huit Agent Skills open source pour Claude Code et Codex. Elles accompagnent l’ingénierie NestJS, l’architecture, les audits de code et les performances.
layout: home

hero:
  name: NestJS Skills
  text: Des frontières claires. De meilleurs choix.
  tagline: Huit compétences pratiques pour comprendre un projet, concevoir une architecture NestJS, améliorer le code et publier en toute sécurité, avec des vérifications fondées sur des preuves.
  image:
    light: /brand/nestjs-skills-mark-light.svg
    dark: /brand/nestjs-skills-mark-dark.svg
    alt: Logo NestJS Skills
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
  - title: Publication Git
    details: Préparez uniquement les changements voulus, recherchez les secrets et publiez commits, demandes de fusion et versions avec soin.
    link: /reference/git-publication/
    linkText: Lire le guide en anglais
  - title: Ingénierie logicielle
    details: Comprenez le projet, choisissez une syntaxe adaptée et vérifiez le plus petit changement cohérent.
    link: /reference/professional-engineering/
    linkText: Lire le guide en anglais
  - title: Audit de code
    details: Des analyses en lecture seule, étayées par des preuves, sur la qualité, l’architecture, la sécurité et l’exécution.
    link: /reference/code-audit/
    linkText: Lire le guide en anglais
  - title: Audit de fonctionnalité
    details: Comparez une fonctionnalité à sa feuille de route documentée et repérez les écarts ou les blocages.
    link: /reference/feature-audit/
    linkText: Lire le guide en anglais
  - title: Architecture et principes
    details: Choisissez des frontières de modules et une architecture adaptées aux besoins réels.
    link: /reference/architecture/
    linkText: Lire le guide en anglais
  - title: Conception orientée objet
    details: Clarifiez les responsabilités, les principes SOLID et les modèles sans ajouter de complexité inutile.
    link: /reference/oop-patterns/
    linkText: Lire le guide en anglais
  - title: Fonctionnalités et performances
    details: Améliorez le cycle des requêtes, les contrats d’erreur, l’observabilité et la montée en charge à partir de mesures.
    link: /reference/features-performance/
    linkText: Lire le guide en anglais
  - title: Feuille de route de mise à niveau
    details: Planifiez une mise à niveau majeure de NestJS par étapes, avec les paquets bloquants, une vérification et un retour arrière.
    link: /reference/upgrade-roadmap/
    linkText: Lire le guide en anglais
---

## Qu’est-ce que NestJS Skills ?

NestJS Skills est une collection open source de huit Agent Skills pour les assistants de programmation comme Claude Code et Codex. Ces compétences les aident à comprendre un projet NestJS, à apporter des changements ciblés, à examiner la qualité du code et à vérifier le comportement à l’exécution.

## Par où commencer ?

Le [guide de démarrage](./guide/getting-started) explique comment installer la collection et choisir une compétence. Les guides techniques détaillés restent en anglais ; chaque carte mène directement au guide correspondant.

### Une démarche d’ingénierie cohérente

Les compétences partagent les mêmes principes : examiner le dépôt réel, respecter les contrats existants, choisir la solution sûre la plus simple et vérifier le résultat par des tests ou des mesures. Chacune a un périmètre précis et passe le relais lorsque le travail l’exige.

Pour un changement important, commencez par clarifier les frontières du système, puis les responsabilités des objets, et enfin les fonctions NestJS et les vérifications nécessaires.

## Installer la collection

Le format ouvert Agent Skills fonctionne avec Claude Code, Codex et les outils compatibles :

```bash
npx skills add amirtaherkhani/nestjs-skills
```

Consultez le [guide de démarrage](./guide/getting-started) pour installer un seul skill et découvrir les commandes utiles.
