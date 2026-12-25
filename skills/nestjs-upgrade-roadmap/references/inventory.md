# Upgrade Inventory

Record what is installed and where it runs. Every check here only reads. Do not install, build, or start the application to fill a gap; mark the item as unknown.

## Read these facts

| Fact | Where to look | Why it matters |
| --- | --- | --- |
| Installed versions | The lockfile, not the ranges in `package.json` | `^11.0.0` can resolve to any 11.x release |
| Duplicate framework copies | `npm ls @nestjs/core @nestjs/common`, or the package manager's equivalent | Two copies break dependency injection in ways the compiler does not show |
| Node.js version | Local version files, `engines`, CI workflows, every `FROM` line, serverless runtime settings | Each place upgrades separately, and the oldest one decides |
| Package manager | `packageManager` and the lockfile format | Peer dependency rules differ between managers |
| Compiler setup | Every `tsconfig*.json`, including `extends`, and the TypeScript version | A compiler major can fail the build before NestJS does |
| Module format | `type` in `package.json`, `module` and `moduleResolution`, bundler settings | It decides how ESM and CommonJS packages load |
| Test runner | Runner and transformer configuration | A runner can need a newer Node.js than the application |
| HTTP adapter | The type passed to `NestFactory.create` and the platform package | Adapter plugins have their own majors |
| Other transports | GraphQL, WebSocket and microservice packages, and their clients | Producers and consumers may run different versions during a rollout |
| Custom framework use | Imports from `@nestjs/*/…` internal paths, custom adapters, patched packages | Internal paths have no compatibility promise |
| Deploy target | Container, serverless or virtual machine; rollout and rollback method | It sets what "roll back" means |

## Commands that only read

```bash
node --version
npm ls --depth=0
npm ls @nestjs/core @nestjs/common reflect-metadata rxjs
git grep -nE '^FROM |node-version|NODE_VERSION|"engines"' -- ':!*lock*'
git grep -nE "from '@nestjs/[a-z-]+/"
```

- `npm ls` reads `node_modules`, which can differ from the lockfile. When they disagree, trust the lockfile and report the difference.
- Use the commands of the project's own package manager. In a workspace, repeat the inventory for each application, and note shared packages that must move together.
- Do not print `.npmrc`, `.env` or registry credentials. A private registry matters; its token does not belong in a plan.

## When there is no lockfile

- Do not generate one while planning. An install resolves versions today, which are not the versions that run in production.
- Record the ranges from `package.json` as "declared, not installed". Ask for the versions from the running image or a recent build log.
- Make "commit a lockfile that matches production" a done-criterion of the baseline stage. Without it, no later stage has a reliable rollback.

## Record unknowns

Write each unknown as a question with an owner, for example "Which Node.js version does the worker image use?". An unknown runtime or package version blocks the stage that depends on it, not the whole plan.
