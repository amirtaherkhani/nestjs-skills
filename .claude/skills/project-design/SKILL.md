---
name: project-design
description: Adds or updates anything people see in NestJS Skills in the project's own style. Use when adding or changing a docs page, the README, an article, a cover, a drawing, the logo, a wallpaper or an animation, or when checking that one of them matches the design.
---

# Design for NestJS Skills

The look is paper, ink and colored picture tiles. Find the part you are changing, open its one guide, and follow its "Add" or "Update" steps. What may never change is in `.claude/rules/design.md`. The design page outside the repository is a copy: `.claude/rules/design-sync.md` says how to keep both the same. When docs must change for a release, use the `update-docs` skill.

## Pick the guide

| You want to add or update | Guide |
| --- | --- |
| The home page, a theme style, the footer, navigation | `references/site-pages.md` |
| The text, title block, tables or code of a docs page | `references/content-layout.md` |
| `README.md` | `references/readme.md` |
| An article or its cover | `references/articles.md` |
| A share image, release image or social preview, by script or AI tool | `references/images.md` |
| A skill drawing, a card picture or a page banner | `references/drawings.md` |
| The logo or an icon | `references/logo.md` |
| A background pattern | `references/wallpapers.md` |
| Anything that moves | `references/motion.md` |

A new skill needs four of them, in this order: drawings, images, site pages, then `update-docs`.

## Shared colors

The source is `docs/.vitepress/theme/custom.css`. Use its variables in CSS and these values in SVG files.

| Role | Light | Dark | Variable |
| --- | --- | --- | --- |
| Page | `#faf9f5` | `#141413` | `--vp-c-bg` |
| Soft surface, sidebar, code | `#f0eee6` | `#1f1e1d` | `--vp-c-bg-alt` |
| Raised card | `#ffffff` | `#262624` | `--vp-c-bg-elv` |
| Text | `#141413` | `#faf9f5` | `--vp-c-text-1` |
| Second text | `#3d3d3a` | `#c2c0b6` | `--vp-c-text-2` |
| Quiet text | `#5e5d59` | `#9c9a92` | `--vp-c-text-3` |
| Hairline | `#dedcd1` | `#3d3d3a` | `--vp-c-divider` |
| Link | `#8f4f39` | `#e08f75` | `--vp-c-brand-1` |
| Focus ring | `#2c84db` | `#90c3f6` | `--ns-focus` |

Pictures use the same colors in light and dark mode: ink `#141413`, paper `#FDFCF8`, clay `#D97757`, and one tile color per skill.

| Skill route | Tile | Name |
| --- | --- | --- |
| `git-publication` | `#EADBBC` | sand |
| `professional-engineering` | `#788C5D` | olive |
| `code-audit` | `#8B87DD` | violet |
| `feature-audit`, and the home drawing | `#D97757` | clay |
| `architecture` | `#BCD1CA` | mist |
| `oop-patterns` | `#B9B9B3` | stone |
| `features-performance` | `#6A9BCC` | sky |
| `upgrade-roadmap` | `#D4A27F` | tan |

## Shared fonts

All font files are in `docs/public/fonts/`, with their licenses. Load no font from another site.

| Use | Font | Weight |
| --- | --- | --- |
| Titles | Newsreader | 400 |
| Text, buttons, labels | Hanken Grotesk | 400 to 700 |
| Code | JetBrains Mono | 400 to 700 |
| Persian titles | Noto Naskh Arabic | 600 |
| Persian text | Vazirmatn | 400 to 700 |
| Japanese and Chinese | The reader's own sans font | Titles 600 |

## Before you finish

1. Read the value again in the file it comes from. If a guide and the code disagree, the code is right: fix the guide in the same change.
2. Run `npm test`.
3. Look at the result in a browser: `npm run docs:dev` for the site. Check light and dark, a phone width (375 px) and a wide one (1280 px), and Persian for right to left.
4. If the design page shows the changed part, change `assets/design-page.html` too, as `.claude/rules/design-sync.md` says.
5. Say in the pull request what you did not look at.
