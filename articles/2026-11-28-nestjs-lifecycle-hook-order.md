---
title: Do not rely on lifecycle hook order between NestJS providers
published: false
tags: nestjs, node, typescript, ai
canonical_url:
---

Some NestJS code only works because of the order in which Nest happens to call two lifecycle hooks. Nobody wrote that order down as a requirement, so nobody notices it until a refactor, or a framework upgrade, changes it.

The NestJS 12 migration guide has a short section on exactly this. Here is what it says, what the official docs do and do not promise, and a small experiment that shows how easy it is to depend on an order you were never given.

## What the docs say

The [migration guide](https://docs.nestjs.com/migration-guide) has a section called "Lifecycle hook ordering". In NestJS 12, lifecycle hooks are "called by component hierarchy level". That can change the order of `onModuleInit`, `onApplicationBootstrap` and the shutdown hooks "when multiple providers or modules depend on one another". If your application relies on a specific order between related providers, the guide asks you to review that flow during the upgrade.

The [lifecycle events page](https://docs.nestjs.com/fundamentals/lifecycle-events) defines one ordering, and it is by module:

- `onModuleInit` and `onApplicationBootstrap` run module by module, by distance from the root module. The most deeply imported modules, and global modules, go first. The root module goes last.
- Each module's hooks are awaited before Nest moves to the next module.
- Shutdown hooks run in the reverse order.

That is all. The page says nothing about the order of providers inside one module. The migration guide does not say in which direction the order changes in v12, and I have not run v12, so I will not guess.

## The failure mode

Suppose a pool opens a connection in `onModuleInit`, and a second provider warms a cache from it. In practice you write the second provider like this:

```ts
@Injectable()
export class Pool implements OnModuleInit, OnApplicationShutdown {
  open = false;

  async onModuleInit(): Promise<void> {
    await sleep(10); // stands in for a real connect()
    this.open = true;
  }
  onApplicationShutdown(): void { this.open = false; }
}

@Injectable()
export class ImplicitWarmer implements OnModuleInit, OnApplicationShutdown {
  constructor(private readonly pool: Pool) {}

  onModuleInit(): void {
    if (!this.pool.open) throw new Error('pool not open yet');
    // warm the cache from the pool
  }
  onApplicationShutdown(): void {
    // flush pending writes through this.pool
  }
}
```

It reads naturally. `ImplicitWarmer` injects `Pool`, so Nest must construct `Pool` first. The next step is to assume that `Pool`'s hooks have also finished first. Constructor order is dependency order. Hook order is a separate thing, and a dependency in the constructor does not make Nest wait for the other provider's hook.

## What actually happens

I ran this against NestJS 11.2.7, the version pinned by this repository's lockfile, with a small script (the full code is not part of the repository's test suite). Each row creates an application context from one module, which runs the init hooks, then calls `app.close()`.

| Setup | Result on 11.2.7 |
| --- | --- |
| Same module, providers `[Pool, ImplicitWarmer]` | startup fails: `pool not open yet` |
| Same module, providers `[ImplicitWarmer, Pool]` | startup fails: `pool not open yet` |
| `Pool` in an imported module, `ImplicitWarmer` in the root module | starts; warmer sees an open pool |

Inside one module, the implicit check fails in both declaration orders. The failure is consistent with both `onModuleInit` hooks starting before either has finished, so `ImplicitWarmer` checks `open` while `Pool` is still waiting on its connection. I did not read Nest's internals to confirm that. It fits the docs, which promise no order between providers in the same module.

When `Pool` lives in an imported module, the same warmer works. That is the one guarantee the docs give: the imported module's hooks are awaited before the root module's hooks run.

Shutdown is where it gets quieter. This time the second provider is a `Flusher` that records whether the pool is still open when it runs `onApplicationShutdown`, in one module:

| Providers | Flusher sees |
| --- | --- |
| `[Pool, Flusher]` | `pool.open = false` |
| `[Flusher, Pool]` | `pool.open = true` |

On 11.2.7 the shutdown order inside a module followed the order I listed the providers in. Reordering the `providers` array would turn a clean flush into a write to a closed pool. Nothing in the docs promises this behavior. It is what one version did in one run, and the table is only an observation.

This is also why I would not trust a test that passes today as proof. A test of hook order proves the order for that module graph and that framework version. Run it again after an import change and after a major upgrade.

## Make the dependency explicit

There are two fixes, and both put the dependency in code instead of in ordering.

**Move the dependency into an imported module.** Put `Pool` in a module, export it, and import that module where it is used. The documented module-by-module order now covers you at startup, and the reverse of that order covers shutdown. In my run, the warmer's flush saw `pool.open = true` before `Pool` closed. This is the simplest option when the relationship is real, and it makes the module graph tell the truth.

**Expose an awaitable method and wait on it.** When two providers must live together, the provider that is waited on exposes a promise created at construction time:

```ts
@Injectable()
export class Pool implements OnModuleInit {
  open = false;
  private markOpen!: () => void;
  private readonly opened = new Promise<void>((resolve) => { this.markOpen = resolve; });

  async onModuleInit(): Promise<void> {
    await sleep(10);
    this.open = true;
    this.markOpen();
  }
  whenOpen(): Promise<void> { return this.opened; }
}

@Injectable()
export class ExplicitWarmer implements OnModuleInit {
  constructor(private readonly pool: Pool) {}

  async onModuleInit(): Promise<void> {
    await this.pool.whenOpen();
    // warm the cache from the pool
  }
}
```

The promise exists from the constructor onward, so `whenOpen()` is safe to call whether `Pool`'s hook has started or not. In my run this started cleanly with the providers in either order. The [asynchronous initialization section](https://docs.nestjs.com/fundamentals/lifecycle-events) of the lifecycle page confirms that an `async` hook that awaits work defers application initialization, which is what makes this wait meaningful.

One trade-off: if `Pool` never finishes, the warmer waits forever. The same is true of any hook that awaits a connection. Give the connect call its own deadline.

## An upgrade checklist

If you are planning a move to NestJS 12, this is the review the migration guide asks for, made concrete:

1. List every `onModuleInit`, `onApplicationBootstrap`, `onModuleDestroy`, `beforeApplicationShutdown` and `onApplicationShutdown` that assumes another provider has already started, or is still open.
2. For each, decide whether the dependency belongs in an imported module or behind an awaited method. Write that down in code.
3. Write a test that records events from both `app.init()` and `app.close()`, and run it on the target version before you merge the upgrade.
4. Remember that request-scoped providers do not receive these hooks at all, according to the lifecycle page, so cleanup cannot live there.

## Where this project fits

I maintain NestJS Skills, a set of agent skills for NestJS work. This week's change added this guidance to its features-and-performance reference, so an AI coding agent that loads the skill is told to make startup dependencies explicit and to test init and close order on the target version. I have no measurement that this improves agent output, and the repository does not claim one. The scenario that covers it is a written prompt, not a completed evaluation. The repository's examples also run NestJS 11.2.7, so neither the v11 nor the v12 order between providers is executed there.

The one tested lifecycle example in the repository is narrower than this article: a single provider that awaits its connection during init and its release during `app.close()`, with the hook phases asserted in order.

If you want to try the skills:

```bash
npx skills add amirtaherkhani/nestjs-skills
```

Repository: https://github.com/amirtaherkhani/nestjs-skills

## Takeaway

A constructor dependency tells Nest what to build first. It does not tell Nest to finish another provider's hook first. Between modules the docs give you an order, and between providers in one module they give you none. If correctness depends on an order, put it in the module graph or in an awaited method, then test `init` and `close` on the version you ship.
