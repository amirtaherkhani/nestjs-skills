# How tasks and rules are written

Issues, status comments, commits and repository rules files follow one style, so the history reads the same everywhere and tools such as the Claude Duet channel can follow it. Labels and the workflow itself are in `.claude/rules/issue-workflow.md`. NestJS guidance inside a skill follows "Rule format" in `CONTRIBUTING.md` instead.

## Plain writing

- Plain English, short sentences, one idea per line or bullet. No hype, no filler.
- Name files, commands, labels and code in backticks, exactly as they are spelled.
- Link every outside claim. Say "search summary" when the page itself was not opened, and label blogs, job posts and threads as discovery sources.
- Never write credentials, tokens, dashboard links or private details.

## Issue title

`<kind>: <what changes, in plain words>`, where `<kind>` is the issue's `kind:` value: `topic`, `article`, `marketplace`, `chore`, `bug` or `question`. Lower case after the colon unless a name or code needs capitals; no full stop; at most 70 characters.

- `topic: graceful shutdown in containers`
- `chore: group labels by prefix and add a task and rule style guide`

## Issue body

`kind:topic` issues use the "NestJS topic" form's headings, in order: Topic, Production problem, Where it came from, Outside signal and sources, Current coverage, Owning skill, Limits and notes. `/scout` writes the same headings.

Every other kind uses:

```markdown
### Task

What should be true when this is done, in one to three sentences.

### Done when

- [ ] One check a reviewer can tick.

### Notes

Links, limits, files involved.
```

## Status comments

A session posts exactly these, with nothing before the bold word, so the status can be read from the first line:

| When | Comment |
| --- | --- |
| Before work | `**Plan**:` then three to six short lines: what will be added or changed (skills and files), why it matters, the version level, whether review is needed and why, what is left out. |
| Work starts | `**Started** on branch issue/<n>-<slug>.` |
| Pull request opens | `**Pull request** #<pr>: <what changed, one line>.` |
| Work stops | `**Blocked**: <reason, one sentence>.`, then the last lines of the failing output in a code block, then `Add status:ready to try again after <what must change>.` |
| Waits for review | `**Needs review**: <reasons>.` and the pull request link. |
| After a release | `**Released** v<x.y.z>: <link to the GitHub release>.` |

The merge closes the issue; no other comment is needed.

## Commit and pull request

- Commit subject: `<type>(<scope>): <summary> (#<n>)` in Conventional Commits. `<type>` is `feat` for new skill guidance, `fix` for a wrong claim or bug, `docs`, `test` or `chore`. `<scope>` is the skill without `nestjs-`, or the `area:` value. Imperative, lower case, no full stop, at most 72 characters.
- Commit body: why the change is needed and what it does not prove, wrapped at 72 characters.
- Pull request title: the commit subject without `(#<n>)`. Body: `.github/pull_request_template.md`, starting with `Closes #<n>`.

## Rules files

Rules live in `.claude/rules/`, one subject per file, named with a kebab-case noun (`issue-workflow.md`, `model-routing.md`).

- Start with an H1 that names the rule, then one to three sentences on what it covers and why.
- Use H2 sections. Write each rule as one imperative bullet, and add the reason when it is not obvious.
- Use a table for any list of choices: labels, routes, comment formats.
- State a rule once. Other files link to the file that owns it; `AGENTS.md` keeps only a short summary for tools that do not read `.claude/rules/`.
- End with a "Limits" section when the rule touches anything outside the repository.
- Keep a file under about 80 lines; split it when it grows past that.
- Names in a rule must match the code. `npm test` checks every label a rule, command, form or workflow uses against `.github/labels.json`.

Commands in `.claude/commands/` follow the same style: front matter with `description` and `argument-hint`, a "Hard limits" section, then numbered steps that each start with a bold verb.
