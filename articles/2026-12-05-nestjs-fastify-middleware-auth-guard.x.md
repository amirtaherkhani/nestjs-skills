1/5
Auth in NestJS middleware bound with forRoutes() on the Fastify adapter can fail open. Nest's path matcher picks the middleware, Fastify's router picks the handler. If they read the URL differently, the handler runs and the check never does.

2/5
GitHub advisories on nestjs/nest describe this for several URL shapes: percent-encoded paths, trailing and duplicate slashes, HEAD served by a GET route, an empty route parameter. Each is patched separately, so it is a class of bug.

3/5
The fix is where the decision lives. Middleware only parses the credential and sets request.user. A global APP_GUARD denies when there is no principal unless the route has explicit @Public() metadata. Guards run after all middleware.

4/5
I ran that guard on Express with NestJS 11.2.7: no token 401, valid token 200, @Public route 200, an unannotated controller 401. I did not run Fastify and did not reproduce any bypass. Test the URL variants on your own adapter.

5/5
Upgrade the adapter, but do not rely on the upgrade alone. Full write-up with the advisory links and what I did not verify: <DEV URL>
