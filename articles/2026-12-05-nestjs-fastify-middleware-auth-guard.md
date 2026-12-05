---
title: Do not put your NestJS access check in path-matched middleware on Fastify
published: false
tags: nestjs, node, typescript, security
canonical_url:
---

A common NestJS setup looks like this: a middleware reads the bearer token, returns 401 when it is missing, and `forRoutes(AccountsController)` attaches it to the routes that need it. It reads well and it works in a happy-path test.

On the Fastify adapter, several published advisories show it can also fail open. A request reaches the handler and the middleware never runs. This article explains why that happens, what to move, and what I did and did not verify.

## Two components read the URL

In a Nest app on Fastify, two separate pieces decide what a request means:

1. Nest's own path matcher decides whether a middleware applies to the URL.
2. Fastify's router decides which handler gets the request.

If they read the same URL differently, the handler can run while the middleware is skipped. The check was never rejected; it never happened.

The official [middleware page](https://docs.nestjs.com/middleware) already shows that the matcher is adapter-specific. A warning there says a plain string path such as `forRoutes('cats')` also runs the middleware for subpaths like `/cats/breed` on Express, but with Fastify it matches only `/cats`. The same configuration means different things on different adapters.

## What the advisories describe

I read these advisories in the `nestjs/nest` repository through the GitHub API on 2026-12-05. All concern `@nestjs/platform-fastify` and middleware bound through `MiddlewareConsumer`:

- [GHSA-8wpr-639p-ccrj](https://github.com/nestjs/nest/security/advisories/GHSA-8wpr-639p-ccrj) (CVE-2025-69211): with `.forRoutes('admin')`, a request to `/%61dmin` did not match the middleware path, but the controller for `/admin` still ran.
- [GHSA-r4wm-x892-vjmx](https://github.com/nestjs/nest/security/advisories/GHSA-r4wm-x892-vjmx) (CVE-2026-2293): when Fastify options such as `ignoreTrailingSlash`, `ignoreDuplicateSlashes` or `useSemicolonDelimiter` are enabled, path variants skip the middleware while Fastify normalizes them to the protected route. The advisory calls it a fail-open design issue: the security check and the dispatch use different URL interpretations.
- [GHSA-wf42-42fg-fg84](https://github.com/nestjs/nest/security/advisories/GHSA-wf42-42fg-fg84) (CVE-2026-33011): Fastify serves a `HEAD` request with the matching `GET` handler. The `GET` middleware is skipped and the handler still runs.
- [GHSA-6v32-fjc9-9qf6](https://github.com/nestjs/nest/security/advisories/GHSA-6v32-fjc9-9qf6) (CVE-2026-54281): a trailing slash skips the middleware, on the default Fastify configuration. I do not quote a fixed version for this one, because the advisory's own text and its version fields do not agree with each other.
- [GHSA-c987-fv5x-hmpg](https://github.com/nestjs/nest/security/advisories/GHSA-c987-fv5x-hmpg): a request that leaves a route parameter empty matched the route but not the middleware. Its stated workaround is to enforce authentication and authorization in guards instead of middleware.

The advisory list also has two reports about absolute-form request targets. Each advisory is a separate issue with its own patch. I am deliberately not listing fixed versions here: check the advisory for the version you run.

The pattern matters more than any single entry. Each time, someone found another URL shape on which the two components disagree. Patching closes the shape that was found. It does not change the design, where a skipped middleware means an open route.

## The weak shape

This is the setup from the opening, written out:

```ts
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: any, _res: any, next: () => void) {
    if (!isValid(req.headers.authorization)) {
      throw new UnauthorizedException(); // the access decision lives here
    }
    next();
  }
}

@Module({ controllers: [AccountsController] })
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(AccountsController);
  }
}
```

Two things make this fragile. The decision depends on a path match, and the default when the match fails is "allow". A new controller that nobody adds to `forRoutes` is public, and nothing fails to tell you.

## Move the decision to a guard

The [guards page](https://docs.nestjs.com/guards) says that guards run after all middleware and before any interceptor or pipe. It also says middleware is context-blind: it does not know which handler runs after `next()`, while a guard gets the `ExecutionContext` and knows exactly what will run. A guard is attached to the handler that was selected, not to a URL pattern, so it does not depend on the matcher agreeing with the router.

The split I use:

- Middleware parses the credential and attaches `request.user` if it is valid. It never rejects.
- A global guard denies when there is no principal, unless the route is explicitly marked public.

```ts
export const IS_PUBLIC = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC, true);

@Injectable()
export class DenyByDefaultGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;
    const request = context.switchToHttp().getRequest();
    if (!request.user) throw new UnauthorizedException();
    return true;
  }
}

@Module({
  controllers: [AccountsController, HealthController],
  providers: [
    AuthMiddleware, // parses only
    { provide: APP_GUARD, useClass: DenyByDefaultGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*splat');
  }
}
```

I registered the guard with `APP_GUARD` rather than `app.useGlobalGuards()`. The guards page notes that a guard registered outside any module cannot inject dependencies, and this one needs `Reflector`.

Now the default is reversed. A controller added tomorrow is protected until someone writes `@Public()` on it, and public routes are visible in the code instead of inferred from a list of protected paths.

One detail from the docs is worth noticing. The guards page builds a `RolesGuard` that returns `true` when a route has no roles metadata. That is a sensible shape for a role check layered on top of authentication, but it allows by default. If a guard like that is your only gate, an unannotated route is open. The deny-by-default part has to be written on purpose.

## What I ran, and what I did not

I ran the code above against NestJS 11.2.7 on the Express adapter, which is what this repository has installed. The results:

| Request | Status |
| --- | --- |
| `GET /accounts/42`, no token | 401 |
| `GET /accounts/42`, valid token | 200 |
| `GET /accounts/42`, invalid token | 401 |
| `GET /health` (marked `@Public()`), no token | 200 |
| A controller with no annotation, no token | 401 |

That shows the guard logic: deny without a principal, allow the public route, and deny the forgotten route. It says nothing about Fastify.

What I did not do:

- I did not run the Fastify adapter, and I did not reproduce any of the bypasses above. No example in the NestJS Skills repository runs Fastify or middleware, and I wrote none for this article. Everything about the bypasses comes from the advisories as written.
- I did not verify that a guard covers every URL variant Fastify's router accepts. That claim rests on the documented guard order and on the workaround in GHSA-c987-fv5x-hmpg. I would still test it on the real adapter.
- I did not check any fixed version against the version you run. Do that yourself in the advisory list.
- I did not open the NVD pages for the CVE numbers.

## Test it on the adapter you ship

Because the failure only appears with a particular adapter and URL shape, a test on Express proves little. The [testing page](https://docs.nestjs.com/fundamentals/testing) shows how to build a `NestFastifyApplication` and send requests with `inject()` without a listening server. Here is the shape of the test I would write, not something I ran:

```ts
const variants = [
  '/accounts/42/',     // trailing slash
  '//accounts/42',     // duplicate slash
  '/%61ccounts/42',    // percent-encoded path
  '/accounts/',        // empty route parameter
];

for (const url of variants) {
  const res = await app.inject({ method: 'GET', url });
  expect([401, 403, 404]).toContain(res.statusCode);
}

const head = await app.inject({ method: 'HEAD', url: '/accounts/42' });
expect([401, 403, 404]).toContain(head.statusCode);
```

The assertion is "never the handler result", not "exactly 401". A 404 for an odd URL is fine. Repeat it with your global prefix, and with any Fastify router options you enable. The test covers the routes and the version you test, nothing more.

A guard also does not make the handler safe against odd input. In the empty-parameter case the handler can still receive an empty value, so validate path parameters too. And it applies to Nest route handlers: anything served outside them, such as a raw Fastify route, needs its own check.

## When middleware is still right

Keep middleware for transport work that must happen for every request: correlation IDs, body handling, parsing a credential. Moving the decision to a guard adds one enhancer per request. I have not measured that cost and I make no claim about it.

## Summary

Decide access in a global guard that denies by default, with explicit `@Public()` metadata. Keep middleware for parsing. Upgrade the adapter, but do not treat the upgrade as the whole fix, and test the URL variants on the real adapter.

I maintain NestJS Skills, a set of agent skills for NestJS work. This guidance is now a section of its security reference, with a written evaluation prompt for the Fastify case. That prompt is not a completed evaluation. If you want to try the skills: `npx skills add amirtaherkhani/nestjs-skills` ([repository](https://github.com/amirtaherkhani/nestjs-skills)).
