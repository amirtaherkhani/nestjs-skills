# Roadmap Template

Write one stage per change that can be released and rolled back alone. Keep this order, leave out stages with no work, and split a stage that needs two different rollbacks.

## Stage format

```markdown
### Stage 2: Runtime

- **Goal:** one sentence.
- **Changes:** files, packages and exact versions.
- **Owner:** the skill, person or team that carries it out.
- **Done when:** results that someone else can check.
- **Risks:** what can go wrong, and the sign that shows it.
- **Rollback:** the exact step back, and what it does not undo.
- **Check:** the command to run.
```

Take commands from the project's own scripts. Do not invent one; write "no check exists" and add it to the baseline stage.

## Stages

| Stage | Done when | Main risk | Rollback |
| --- | --- | --- | --- |
| 1. Baseline | On the current major, build, tests, startup and shutdown pass; the lockfile is committed; key responses are recorded | Old failures look like upgrade failures | Nothing to undo |
| 2. Runtime | The current major runs on the new Node.js version everywhere: local, CI, image and serverless | One place stays on the old version | Return to the previous image and version files |
| 3. Toolchain and packages | Compiler, test runner, `@nestjs/*` and peer packages are at the matrix versions, with no peer conflict, and the build passes | Two copies of a framework package | Restore the manifest and lockfile together, then reinstall |
| 4. Manual fixes | Every item the official guide leaves to the team is fixed or marked as not used | An item that compiles but behaves differently | Revert the commits of this stage together with stage 3 |
| 5. Behavior checks | The baseline checks pass again, and each difference is accepted or fixed | Defaults change while the build stays green | Do not release; go back to stage 4 |
| 6. Release | The new version has served real traffic for an agreed time within its error and latency limits | Old and new versions run at the same time | Redeploy the previous artifact |
| 7. Optional features | Each new feature has its own change and its own reason | The upgrade becomes hard to review | Revert that feature only |

Stages 3 and 4 often land in one pull request, because the build may not pass between them. Keep them as separate commits.

## Make the rollback real

- Name the artifact to go back to, and check that it is still stored. "Revert the pull request" does not help when the old image was deleted.
- Do not put a database migration in an upgrade stage. If one cannot be avoided, the old version must still work with the new schema.
- During a rolling release, both versions read the same queues, caches and sessions. Check that each can read what the other writes, or drain them first.
- Set the limits that trigger a rollback before the release, and name who decides.

## Check behavior, not only the build

Record these in stage 1 and compare them in stage 5:

- Status, body and headers for a success, a validation error, a missing route and an unhandled error.
- Startup and shutdown order, and requests in progress during shutdown.
- One message or job for each transport, including a failure and a retry.
- Authentication and authorization on a protected route, for both allowed and refused requests.
- Logs, metrics and traces that alerts depend on.

## More than one major

Write a full set of stages for the next major only, and one line for each later major. Take a new inventory and matrix after each one is released. Package versions, blockers and official advice change in the meantime.

## Check the plan before handing it over

- Each package in the matrix that is not Ready appears in a stage or in the decisions list.
- No stage depends on an unknown without saying so.
- Each stage has all of its fields, and its check command exists in the project.
- Optional features, module-format changes and refactoring are not inside stages 1 to 6 unless the target requires them.
