---
title: Your NestJS 12 Zod schema may not be validating anything
published: false
tags: nestjs, node, typescript, security
canonical_url:
---

NestJS 12 adds a `schema` option to parameter decorators, so you can write `@Body({ schema: createOrderSchema })` and use Zod, Valibot or ArkType instead of class-validator. The route reads as validated. The type says the data is valid. Yet in one common migration state, nothing checks it.

This article describes that state, why it happens, and how to make sure the schema runs. A note on evidence first: I read the NestJS documentation and the framework source for this. I did not run the code below. The examples in my repository still run NestJS 11.2.7 and have no Zod dependency, so every snippet here follows the official docs and has not been executed by me. I come back to this at the end.

## The setup that looks right

Say `POST /orders` used to validate with a class:

```ts
export class CreateOrderDto {
  @IsString() sku: string;
  @IsInt() quantity: number;
}
```

`main.ts` registers the usual pipe:

```ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
```

During the move to NestJS 12 you add a Zod schema and attach it to the route:

```ts
const createOrderSchema = z.object({
  sku: z.string(),
  quantity: z.number().int().positive(),
});

@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  return this.orders.create(dto);
}
```

The schema says `quantity` must be positive. The old class says only that it is an integer. A request with `quantity: -3` should now get a `400`. Based on how the framework is built, it should not: the order reaches the service.

## Why nothing runs

There are two separate facts.

**The `schema` option only attaches metadata.** The [migration guide](https://docs.nestjs.com/migration-guide) says it plainly: on its own, the decorator only attaches schema metadata, and to validate against it you register the built-in `StandardSchemaValidationPipe`. A pipe is what runs. Without that pipe in the chain, the schema is a label on the parameter.

**`ValidationPipe` does not read it.** The [validation chapter](https://docs.nestjs.com/application/validation) says `ValidationPipe` only validates parameters typed with a class, and `StandardSchemaValidationPipe` only validates parameters that declare a schema. In the `ValidationPipe` source on the `nestjs/nest` `master` branch, the decision rests on the parameter's `metatype` (its reflected type). I found no reference to `schema` in that file.

So with only `ValidationPipe` registered and `dto: CreateOrderDto` still typed with the old class, the pipe validates the class decorators. They allow `-3`. The Zod rule is never consulted.

The failure is quiet. The code compiles, the happy-path test passes, and the handler's TypeScript type claims data that was never checked.

## The fix

Bind the schema pipe. It can sit next to `ValidationPipe`:

```ts
import { StandardSchemaValidationPipe, ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(
  new ValidationPipe({ whitelist: true }),
  new StandardSchemaValidationPipe(),
);
```

The docs say both can be registered at the same time, which lets you migrate one route at a time. The schema pipe passes through every parameter that has no schema, so binding it globally does not disturb the class-DTO routes. You can also bind it on a controller or a single route.

Then change the parameter type so the class is no longer in play:

```ts
type CreateOrderDto = z.infer<typeof createOrderSchema>;

@Post()
create(@Body({ schema: createOrderSchema }) dto: CreateOrderDto) {
  return this.orders.create(dto);
}
```

This is the shape the docs use: define the schema, infer the type from it, attach the schema to the parameter.

Why the type matters: if you leave the old class as the type, both pipes can look at the same value with different rules. A `z.infer` type is a TypeScript type alias with no runtime class, so there is nothing for `ValidationPipe` to validate there. In the `ValidationPipe` source, a parameter whose reflected type is `Object` (among a few others) is not validated. I did not compile an example to confirm what TypeScript emits for a `z.infer` type.

## Four behaviors that change when you switch

**Unknown fields are decided by the schema.** `whitelist` and `forbidNonWhitelisted` belong to `ValidationPipe`. For Zod, the docs list the equivalents: `z.object()` strips unknown properties, `z.strictObject()` rejects them, and `z.looseObject()` keeps them. If your old config rejected extra fields on writes, `z.object()` is a quieter default than you had. Pick deliberately.

**Path and query values are strings.** The docs use coercing schemas for these, such as `z.coerce.number().int().positive()` on `@Param('id', { schema })`. By default the pipe hands the handler the schema's output, so coercions, defaults and transformations take effect. Setting `transform: false` passes the original input through.

**Custom decorators are skipped.** The pipe validates a custom parameter decorator only when you set `validateCustomDecorators: true`. In the source, a parameter of type `custom` returns early otherwise.

**Error messages change.** The default is `400 Bad Request`, and each message is the property path followed by the library's own wording, for example `email: Invalid email address`. Your class-validator messages read differently. During a mixed migration, one API returns two message styles. If clients parse the details, the pipe takes an `exceptionFactory` that receives the issues, so you can map them to your existing error contract. For gateways and microservices the same option can return a `WsException` or `RpcException`.

One more caution, from the [pipes chapter](https://docs.nestjs.com/pipes): in a hybrid application, `useGlobalPipes()` does not set up pipes for connected microservices by default. If you run a hybrid app, do not assume the HTTP binding covers the message handlers.

## Prove the binding with a test

The failure is silent, so test it through the real transport. This is what I would write; I have not run it:

```ts
it('rejects a quantity only the schema rejects', () =>
  request(app.getHttpServer())
    .post('/orders')
    .send({ sku: 'A-1', quantity: -3 })
    .expect(400));

it('applies the chosen unknown-field policy', async () => {
  const res = await request(app.getHttpServer())
    .post('/orders')
    .send({ sku: 'A-1', quantity: 2, isAdmin: true });
  // z.object() strips the field; z.strictObject() would answer 400
});
```

Keep one class-DTO route in the same test run, so you notice if the global pipes change how it behaves. The first test is the important one. It uses a value that the old class accepts and the new schema rejects, so it fails if the schema pipe is not bound.

These tests prove only the routes you test, on the version you installed.

## What I did not verify

- I did not execute any of this. The repository examples run NestJS 11.2.7, and there is no Zod dependency, so neither pipe runs in them.
- I did not run the combined global registration, the exact error format, or the `z.infer` skip. The error format shown comes from the validation chapter; the skip comes from reading `ValidationPipe`.
- The framework statements were read from the docs repository and the `nestjs/nest` source on the `master` branch on 2026-12-12, because the rendered pages did not return readable text. Check them against the version you run.
- Zod's behavior for `z.object()`, `z.strictObject()` and `z.looseObject()` is taken from the NestJS chapter, not from Zod's own docs.
- Schema-based response serialization (`StandardSchemaSerializerInterceptor`) is a separate feature that I did not cover.

## Where this came from

I maintain NestJS Skills, a set of agent skills for NestJS work. This week I added guidance on this migration trap to its Features and Performance skill, with a written evaluation prompt that describes exactly this `-3` quantity case. That prompt is a scenario, not a completed evaluation, and I make no claim about how it changes an agent's output. If you want the skills, the install command from the repository README is:

```bash
npx skills add amirtaherkhani/nestjs-skills
```

Repository: https://github.com/amirtaherkhani/nestjs-skills

You do not need it for the point of this article. The check is two lines in your own test suite: send a value only the schema rejects, and expect `400`.

## Sources

- [NestJS migration guide, Standard Schema section](https://docs.nestjs.com/migration-guide)
- [NestJS validation chapter, schema-based validation](https://docs.nestjs.com/application/validation#schema-based-validation)
- [NestJS pipes chapter](https://docs.nestjs.com/pipes)
- [`StandardSchemaValidationPipe` source](https://github.com/nestjs/nest/blob/master/packages/common/pipes/standard-schema-validation.pipe.ts) and [`ValidationPipe` source](https://github.com/nestjs/nest/blob/master/packages/common/pipes/validation.pipe.ts)
