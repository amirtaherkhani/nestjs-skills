# Merge what is safe, ask for the rest

A session merges its own pull request when checks pass and nothing needs the maintainer, then cleans up. Anything that changes what sessions may do, breaks users, adds a skill or rests on an unchecked claim waits for the maintainer.

## Needs the maintainer's review

A pull request waits when any of these is true. The `Issue sync` workflow adds `pr:needs-review` for the first three automatically; the session adds it for the last.

| Reason | How it shows |
| --- | --- |
| Major version | `version:major` |
| New skill | A new `skills/<name>/SKILL.md` |
| Safety rules | Changes to `.claude/rules/`, `.claude/agents/`, `.claude/commands/`, `.claude/skills/`, `.github/workflows/`, `.github/scripts/`, `.github/labels.json`, `AGENTS.md` or `LICENSE` |
| Unverified claims | A NestJS, Node.js or library behavior claim that was not checked against official docs or a running test |

When a pull request waits:

1. Add `pr:needs-review` if it is missing, and post the "Needs review" comment on the issue.
2. Tell the maintainer directly in the session, in three lines: the pull request link, why it waits, and what to look at first.
3. Stop. Never merge a pull request labelled `pr:needs-review`. When the maintainer says it is merged, continue with "After the merge".

## Merge it yourself

When nothing above applies:

1. Wait for every check: `gh pr checks <pr> --watch`. If one fails, fix it inside this issue's scope and push again; otherwise label the issue `status:blocked`, post the "Blocked" comment and stop.
2. Confirm the pull request is still open, mergeable and not labelled `pr:needs-review`.
3. Merge with a merge commit: `gh pr merge <pr> --merge`. Never use `--admin`, `--squash`, `--rebase` or a force push. GitHub normally deletes the remote branch.

## After the merge

1. Clean up right away, under the conditions in `AGENTS.md`, also when the maintainer merged. From the main checkout, run `git fetch --prune origin`, `git worktree remove .claude/worktrees/issue-<n>`, then `git branch -d issue/<n>-<slug>`. If `-d` refuses only because the local `main` is behind, point the branch at `origin/main` with `git branch -u origin/main <branch>` and run `-d` again. If the remote branch still exists, run `git push origin --delete <branch>`. Never force.
2. If the version changed, wait for the `Release` workflow and confirm the release `v<x.y.z>` exists.
3. Run the `update-docs` skill's after-release check.
4. Post the "Released" comment on the closed issue when a release was made, and report to the maintainer, including what the cleanup removed and what it left and why.

## Limits

Never merge another person's pull request, a pull request from a fork, or one that closes no issue. Never change branch protection or repository settings to get a merge through.
