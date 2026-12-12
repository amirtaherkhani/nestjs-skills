1/5
NestJS 12 lets you write @Body({ schema: zodSchema }). That option only attaches metadata. Until StandardSchemaValidationPipe is bound, nothing runs the schema. The route looks validated and the handler type says so.

2/5
Migrating a route and keeping the old class as the param type? ValidationPipe looks at the class, not the schema. A rule that only Zod has (quantity > 0) never fires, and the bad value reaches your service.

3/5
Fix: bind StandardSchemaValidationPipe (it can sit next to ValidationPipe; it skips params with no schema), and type the param with z.infer instead of the old class. Unknown fields are then decided by the schema: z.object strips, z.strictObject rejects.

4/5
Also: query/path values need coercing schemas, custom decorators are skipped by default, and 400 messages use the library's wording. Add an e2e test that sends a value only the schema rejects. I did not run this code; it follows the docs.

5/5
Full write-up with sources and what I could not verify: <DEV URL>
