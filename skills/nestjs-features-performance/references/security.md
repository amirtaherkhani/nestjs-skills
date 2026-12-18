# Security Rules

Apply defense in depth at every untrusted boundary. Security choices depend on the clients, data, threats, deployment, and installed versions; no single guard, JWT library, or validation pipe secures an application by itself.

## Establish the threat model

Identify trust boundaries, exposed transports, identities, tenants, sensitive data, privileged operations, outbound network access, uploaded content, webhook callers, proxies, and dependency versions. Preserve security controls already required by the repository or platform.

## Validate and bound input

- Define DTO or schema allow-lists for body, path, query, message, job, configuration, and webhook input.
- Reject or intentionally strip unknown fields; make coercion, nullability, defaults, and nested validation explicit.
- Bound body size, strings, arrays, pages, filters, files, decompression, regex work, and GraphQL depth/complexity.
- Use parameterized ORM/driver APIs. Validation is not a substitute for injection-safe queries.
- Validate according to business meaning as well as syntax, and re-check authorization after resolving the target resource.

Nest's `ValidationPipe` is one framework mechanism. Verify global and route-specific options because `transform`, `whitelist`, and `forbidNonWhitelisted` change behavior.

## Separate authentication and authorization

- Authentication establishes a principal; authorization decides whether that principal may perform this action on this resource.
- Use guards and route metadata for coarse policy, then enforce ownership, tenant, state, and field rules in the application operation or policy that has the required data.
- Default sensitive routes to denied when policy metadata or identity is missing.
- Test cross-tenant and horizontal privilege escalation, not only anonymous access.

### Enforce access in guards, not path-matched middleware

Signal: authentication or authorization is decided in middleware bound with `MiddlewareConsumer.forRoutes()` or `exclude()`, especially on `@nestjs/platform-fastify`.

Middleware runs only when Nest's own path matcher selects it, and the router then picks the handler separately. When the two read a URL differently (encoded characters, a trailing or duplicate slash, an empty route parameter, `HEAD` served by a `GET` route, an absolute-form request target), the handler runs and the check never does. The official middleware docs already state that a plain string path matches subpaths on Express but not on Fastify. The `nestjs/nest` security advisories record several such Fastify bypasses, each fixed separately, so treat this as a class of failure rather than one patched bug.

- Make the allow/deny decision in a guard. Guards run after all middleware as part of the matched handler, with its `ExecutionContext`, so they apply to whichever URL variant reached that handler.
- Middleware may still parse a credential and attach `request.user`; the guard must then deny when that principal is missing instead of trusting that middleware ran.
- Prefer a global guard (`APP_GUARD`) that denies by default, with explicit public-route metadata, over a list of protected paths.
- Upgrade the adapter to a release that fixes the advisories listed for the installed version; that does not remove the need for the guard.
- Test the bypass shapes against the real adapter: trailing slash, duplicate slash, percent-encoded path, empty parameter, `HEAD`, and the global prefix. Expect 401/403 or 404, never a handler result.

Trade-off: middleware stays the right place for transport setup, correlation IDs, and body handling that must happen for every request. Moving the decision to a guard adds one enhancer per request, which is not a measured cost here.

JWT is one credential format, not a universal authentication architecture. When used, verify signature and allowed algorithm, issuer, audience, expiry/not-before, key selection, rotation, storage, and revocation/session policy. Do not accept algorithm choice from an untrusted token or build custom cryptography.

## Protect secrets and sessions

- Load secrets from the deployment's secret mechanism and validate required configuration at startup.
- Never commit, log, trace, return, or embed server secrets in client bundles.
- Rotate keys and credentials with an overlap plan.
- For browser cookies, deliberately configure `Secure`, `HttpOnly`, `SameSite`, domain/path, expiry, CSRF defense, and trusted origins.
- For bearer tokens, account for exfiltration, replay, audience, and client storage risk.

## Control output and browser exposure

Return explicit response DTOs or projections and allow-list fields. Do not serialize ORM entities with credentials, reset tokens, internal flags, or private relations.

Serialization controls data exposure; it is not universal XSS prevention. Encode output for its eventual HTML/URL/JavaScript context at the renderer. Sanitize only when intentionally accepting rich content, with a maintained context-appropriate sanitizer.

Configure CORS, proxy trust, security headers, redirects, and cache headers for the actual deployment. CORS is a browser policy, not authentication.

## Defend abusive and risky features

- Rate-limit by an appropriate identity, tenant, route cost, and trusted client IP. Use shared state when limits must span replicas and account for proxy configuration.
- Treat rate limiting as one abuse control, not complete DDoS protection.
- Verify webhook signatures over the required raw bytes, enforce freshness/replay policy, and rotate secrets.
- Restrict outbound URLs to prevent SSRF; validate scheme, resolved destination, redirects, and network ranges according to policy.
- Scan and isolate uploads, generate server-side names, bound size/type, and never trust the original filename or content type alone.
- Apply timeouts and resource bounds to expensive cryptography, parsing, queries, and external calls.

## Operate securely

Use structured audit events for privileged actions without placing secrets or unnecessary personal data in logs. Patch supported runtime and dependency versions, review advisories, minimize production privileges, and keep database/broker/cloud credentials scoped to the owning service.

## Verification gate

- Unit-test policies and ownership decisions.
- E2E-test unauthenticated, forbidden, cross-tenant, malformed, oversized, replayed, and rate-limited requests.
- Test response field allow-lists and log redaction.
- Scan dependencies and container artifacts in CI, then triage results rather than treating a scan as proof of safety.
- Perform focused manual or automated security testing for uploads, webhooks, outbound URLs, rich content, and privileged flows.

This reference owns disclosure and redaction requirements. [Error handling](error-handling.md) owns failure taxonomy and transport mapping; a mapper must satisfy these security rules rather than creating a separate disclosure policy.

For the middleware and guard boundary, read the official [middleware](https://docs.nestjs.com/middleware) and [guards](https://docs.nestjs.com/guards) pages and the [`nestjs/nest` security advisories](https://github.com/nestjs/nest/security/advisories); check the installed adapter version against that list instead of a version copied into this file.

Use current official guidance for [NestJS authentication](https://docs.nestjs.com/security/authentication), [authorization](https://docs.nestjs.com/security/authorization), [rate limiting](https://docs.nestjs.com/security/rate-limiting), [validation](https://docs.nestjs.com/application/validation), and [serialization](https://docs.nestjs.com/application/serialization), plus the OWASP [REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) and [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) cheat sheets.
