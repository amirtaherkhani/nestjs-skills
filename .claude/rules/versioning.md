# Every user-facing change is a release

Each pull request that users would notice ships as its own semantic version, so the version number, `CHANGELOG.md`, the git tag and the GitHub release always describe the same thing. Merging is in `.claude/rules/merge-policy.md`; docs after a release are in the `update-docs` skill.

## What counts as user-facing

| Change | Release |
| --- | --- |
| `skills/`, `examples/`, `docs/`, `README.md`, `LICENSE` | Yes |
| `.claude/`, `.github/`, `scripts/` that only check the repository, `evals/` tooling, `CONTRIBUTING.md`, `AGENTS.md` | No: label the pull request `version:none` and add no `CHANGELOG.md` entry; the issue and pull request are its history |

A pull request that mixes both is user-facing.

## Pick the level

The highest level among the pull request's changes wins.

| Level | When |
| --- | --- |
| `major` | A skill is removed or renamed; an install path, command or skill name changes; guidance reverses earlier advice users may rely on. |
| `minor` | A new skill, reference, example or guidance that teaches something new; new evaluation cases for new guidance. |
| `patch` | A fix to a wrong claim, a bug, a broken command or link; wording, docs-only and translation updates. |

When unsure between two levels, take the higher one and say why in the pull request.

## Bump in the pull request

1. Read the current version from `package.json` on `origin/main`.
2. Set the new version with `npm version <x.y.z> --no-git-tag-version`, which updates `package.json` and `package-lock.json` together.
3. In `CHANGELOG.md`, move everything under `## [Unreleased]` plus this change's entries into a new `## [x.y.z] - YYYY-MM-DD` section, and leave an empty `## [Unreleased]` above it. Entries end with `(#<issue>)`.
4. Bump the metadata `version` of every changed skill by the level of its own change, and list the new skill versions in the section.
5. Label the pull request `version:major`, `version:minor` or `version:patch`.

If `main` moves before the merge, merge `origin/main` into the branch, then repeat the steps from the new base version. Never rebase or force-push.

## Release

The `Release` workflow publishes the tag `v<x.y.z>` and the GitHub release, with notes from the `CHANGELOG.md` section, when the version in `package.json` changes on `main`. Never create a tag or a release by hand. `npm test` fails if `package.json`, `package-lock.json` and the newest `CHANGELOG.md` section disagree.

## Limits

A release never publishes to npm, a marketplace, an article site or a social network. Those stay manual for the maintainer.
