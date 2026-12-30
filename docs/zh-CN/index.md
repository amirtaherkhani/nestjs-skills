---
title: NestJS Skills
description: NestJS Skills 是面向 Claude Code 和 Codex 的八个开源 Agent Skills 集合，提供 NestJS 工程、架构、代码审查和性能方面的指导。
layout: home

hero:
  name: NestJS Skills
  text: 边界更清晰，决策更可靠。
  tagline: 八个实用技能，帮助你理解项目、设计 NestJS 架构、改进代码并安全发布；每一步都强调用证据验证结果。
  image:
    src: /skills/scene-home.svg
    alt: NS 标志位于三个相连的模块之上，一只手正在接上最后一个模块。
  actions:
    - theme: brand
      text: 快速开始
      link: /zh-CN/guide/getting-started
    - theme: alt
      text: 浏览概念
      link: /concepts/request-lifecycle
    - theme: alt
      text: 查看规则
      link: /rules/

features:
  - icon:
      src: /skills/wide-git-publication.svg
      alt: ''
      width: 1200
      height: 526
      wrap: true
    title: Git 发布
    details: 准确暂存所需更改、检查敏感信息，并谨慎创建提交、合并请求和版本。
    link: /reference/git-publication/
  - icon:
      src: /skills/scene-professional-engineering.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 软件工程
    details: 先理解项目，选择合适的语法，再以证据验证最小且完整的改动。
    link: /reference/professional-engineering/
  - icon:
      src: /skills/scene-code-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 代码审计
    details: 通过只读检查和可核验的证据评估质量、架构、安全性与运行行为。
    link: /reference/code-audit/
  - icon:
      src: /skills/scene-feature-audit.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 功能审计
    details: 将功能与已记录的路线图对照，找出差距、遗留路径和阻塞项。
    link: /reference/feature-audit/
  - icon:
      src: /skills/scene-architecture.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 架构与原则
    details: 根据实际需求确定模块所有权、依赖方向和架构层级。
    link: /reference/architecture/
  - icon:
      src: /skills/scene-oop-patterns.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 面向对象与设计模式
    details: 理清对象职责、SOLID 原则和设计模式，避免为了模式而增加复杂度。
    link: /reference/oop-patterns/
  - icon:
      src: /skills/scene-features-performance.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 功能与性能
    details: 根据测量结果改进请求生命周期、错误契约、可观测性和扩展能力。
    link: /reference/features-performance/
  - icon:
      src: /skills/scene-upgrade-roadmap.svg
      alt: ''
      width: 800
      height: 520
      wrap: true
    title: 升级路线图
    details: 分阶段规划 NestJS 大版本升级，明确阻碍升级的包、检查方法和回滚方式。
    link: /reference/upgrade-roadmap/
---

<div class="home-content">

<ModuleRow />

<section class="part">

## 什么是 NestJS Skills？

NestJS Skills 是一个开源技能集，包含八个面向 Claude Code、Codex 等编程代理的 Agent Skills。它帮助代理理解 NestJS 代码库、进行有针对性的工程与架构修改、审查代码质量，并验证运行时行为。

</section>

<section class="part">

## 从哪里开始？

[快速开始指南](./guide/getting-started)介绍了如何安装技能集以及如何选择技能。详细技术指南目前仍为英文；每张卡片都会直接链接到相应的英文指南。

</section>

<section class="part part-model" data-seen>

## 一套连贯的工程方法

这些技能遵循共同原则：先检查实际代码库，保留已有契约，采用足够安全且简单的方案，并通过测试或测量验证结果。每个技能都有明确边界，需要时再交接给下一项。

<div class="sequence">
<div class="sequence-picture" data-seen aria-hidden="true"></div>

::: tip 实用的顺序
处理较大的改动时，先明确系统边界，再梳理对象协作，最后选择合适的 NestJS 运行时功能和验证方式。
:::

</div>
</section>

<div class="install-strip" data-drift>
<div class="wall" aria-hidden="true"></div>
<div>

## 安装技能集

开放的 Agent Skills 格式可用于 Claude Code、Codex 及兼容工具。

有关单独安装某项技能和常用命令，请参阅[快速开始指南](./guide/getting-started)。

</div>

```bash
npx skills add amirtaherkhani/nestjs-skills
```

<MotionSwitch />
</div>

</div>
