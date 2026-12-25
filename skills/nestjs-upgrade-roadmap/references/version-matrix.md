# Version Matrix

Decide package by package whether the target is possible. Read versions from the registry when you plan. Numbers from memory, or from an older plan, are often out of date.

## Choose the packages

Include every `@nestjs/*` package, every package that lists a `@nestjs/*` package as a peer, the HTTP adapter and its plugins, TypeScript, the test runner and its transformer, and database, queue and GraphQL clients used through a Nest integration. Leave out packages that touch neither NestJS nor the runtime change, and say that you did.

## Read each package

```bash
npm view <package> dist-tags --json
npm view <package>@<version> version peerDependencies peerDependenciesMeta engines deprecated --json
```

- Read the exact version you plan to install, not only `latest`. `latest` can already point to a major that another package does not accept.
- A pre-release normally does not satisfy a range such as `^12.0.0`. Do not count one as support.
- For a private package, read its `package.json` at the planned tag or ask its owner.
- A peer range is a claim by the author. A wide range such as `>=10` does not prove that the package was tested with the target.

## Fill the matrix

| Package | Installed | Target | Peer range on NestJS | Node.js floor | Verdict |
| --- | --- | --- | --- | --- | --- |
| Name | From the lockfile | Exact version | From the target version | From `engines` or official docs | One of the verdicts below |

| Verdict | Meaning |
| --- | --- |
| Ready | The installed version already accepts the target major |
| Update | A stable release accepts the target, with no breaking change that affects this project |
| Update with work | A stable release accepts the target and has breaking changes that affect this project |
| Blocked | No stable release accepts the target |
| Unknown | The range is missing, too wide to trust, or could not be read |

Give the source and the date under the table. Never turn Unknown into Ready because an install succeeds; an install can ignore peer conflicts.

## Find the Node.js floor

1. Take the highest floor among all target packages, including the CLI and the test runner. The framework's own floor is often not the highest one.
2. Compare it with official documentation. A package's `engines` field can be lower than the version its documentation supports.
3. Check the release line as well as the number. A range can accept late releases of two lines but not the early releases of the newer one.
4. Check that the current NestJS major also runs on that Node.js version. The runtime stage comes before the framework stage, so both must work together for a while.

Separate the floor for running the application from the floor for tools. Production may need one version while CI needs a newer one.

## When no compatible release exists

Do not hide the problem with `--legacy-peer-deps`, `--force` or an `overrides` entry. Report it as blocked, look for an open issue or pull request about the target in the package's repository, and show the user these options:

| Option | Fits when | Cost |
| --- | --- | --- |
| Wait | The maintainer has announced support, or the upgrade is not urgent | The date is outside the team's control |
| Remove the package | Little of it is used | Its behavior must be written and tested |
| Replace the package | It is no longer maintained | A migration of its own, done before the upgrade on the current major |
| Override the peer range for a time | Only the range is out of date, and tests cover how the project uses it | The team owns the risk until a release appears; record who removes the override and when |

The choice belongs to the user. Until it is made, plan only the stages that do not depend on the package.

## Move together or apart

- Move `@nestjs/*` packages that share a release line in one change, at matching versions.
- Move a package earlier, on the current major, when its target version accepts both majors. It makes the framework change smaller and easier to roll back.
- Keep unrelated updates out. Each one adds a possible cause when something breaks.
