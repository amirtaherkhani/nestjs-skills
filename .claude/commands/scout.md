---
description: Research new NestJS and backend topics and open them as GitHub issues for the maintainer to approve.
argument-hint: "[focus, optional]"
---

Find new NestJS and backend topics worth adding to the skills, and record each one as a GitHub issue on `amirtaherkhani/nestjs-skills`. Follow `.claude/rules/issue-workflow.md`. This command changes no files and opens no pull request.

1. Run the `topic-scout` agent. Pass it the focus `$ARGUMENTS` when given, and the titles of all open and closed `kind:topic` issues (`gh issue list --label kind:topic --state all --limit 200 --json number,title,state`) so it does not repeat them.
2. For each candidate it returns (at most three), search for a duplicate first: `gh issue list --state all --search "<key words> in:title"`. Skip a candidate that matches an open or closed issue, and name it in the report.
3. Open each remaining candidate with `gh issue create --label kind:topic --label area:skills --label skill:<name>` (or `skill:new`) `--label source:<official-docs|advisory|community>`, a title and body as `.claude/rules/task-style.md` describes for topic issues. Do not add `status:ready` or a `priority:` label; the maintainer decides both.
4. Report each new issue link, why it ranks, how strong its outside signal is, and the skipped duplicates.
