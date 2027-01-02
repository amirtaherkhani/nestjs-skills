---
name: update-docs
description: Updates the NestJS Skills docs and GitHub Pages site for a change or a new version, and checks the site after a release. Use inside /task before the pull request of any user-facing change, after a release, or when asked to find docs that drifted from the skills.
---

# Update the docs and the GitHub Pages site

The site at https://amirtaherkhani.github.io/nestjs-skills/ is built from `docs/` by VitePress and deployed by `.github/workflows/deploy-pages.yml` on every push to `main`. Docs ship in the same pull request as the change they describe, so a release never goes out with stale pages. Follow `.claude/rules/task-style.md` for wording.

## Mode 1: before the pull request

Run this in the issue's worktree, after the change itself and the version bump.

1. **List what changed** for users: `git diff --name-status origin/main...HEAD` and this version's `CHANGELOG.md` section.
2. **Never edit generated pages.** `docs/reference/` is rebuilt from `skills/` by `npm run docs:sync` (`scripts/sync-docs.mjs`). A new or renamed skill needs an entry in that script's `skills` list and in the site navigation in `docs/.vitepress/config.mts`.
3. **Update the hand-written pages the change touches:**

   | Change | Pages |
   | --- | --- |
   | Any release | The "Latest release" line in `README.md` and `docs/guide/getting-started.md`: version, link to `releases/tag/v<x.y.z>`, one plain sentence on what it adds |
   | Skill added, removed or its purpose changed | `docs/guide/choose-a-skill.md`, `docs/index.md`, `README.md` |
   | Install path or command | `README.md`, `docs/guide/getting-started.md` |
   | Examples or evaluations | `docs/guide/examples-and-evaluation.md`, `examples/README.md` |
   | A concept a skill teaches | `docs/concepts/` and `docs/rules/index.md` |
   | A finished research topic | `docs/research/README.md` |
   | Articles or marketplace listings | `docs/guide/publications.md` |

4. **Keep the translations in step.** `docs/fa`, `docs/fr`, `docs/ja` and `docs/zh-CN` each have `index.md`, `guide/getting-started.md` and `guide/publications.md`. When the English version of one of those changes, change all four the same way, routed as `.claude/rules/model-routing.md` says for translations. Keep links, versions, code and commands identical.
5. **Search for leftovers** of the old version or old names: `grep -rn "<old version>\|<old name>" README.md docs --include=*.md`, ignoring `docs/reference/` and `CHANGELOG.md`.
6. **Check:** `npm test` builds the site (`docs:build`) and verifies locales, links, icons and marketplace links. Fix every failure before the pull request.
7. **Report** in the pull request which pages changed, or "No docs change needed" with the reason.

## Mode 2: after a release

Run this after the merge, once the `Release` workflow has published `v<x.y.z>`.

1. Wait for the `Deploy documentation` run on the merge commit: `gh run list --workflow deploy-pages.yml --commit <sha>`, then `gh run watch <id> --exit-status`.
2. Confirm the live site shows the release: `curl -fsSL https://amirtaherkhani.github.io/nestjs-skills/guide/getting-started | grep -F "v<x.y.z>"`.
3. If the deploy failed or the page is stale, open a `kind:bug` `area:docs` issue with the run link and the failing output, and tell the maintainer. Do not push a fix straight to `main`.
4. If the release changed the design, update the live design page as `.claude/rules/design-sync.md` says.

## Mode 3: drift check

When asked, compare the docs with the skills and the newest release without changing anything: run steps 1, 3 and 5 of Mode 1 against the last tag, and open one `kind:chore` `area:docs` issue per real gap.

## Limits

Never edit `docs/.vitepress/dist/` or `docs/reference/` by hand, change the Pages settings, or deploy any other way than the workflow.
