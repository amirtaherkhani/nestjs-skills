# Processing and concurrency examples

Run `npm run test:processing` from the repository root after `npm ci`. The runner compiles these examples with the lockfile's NestJS 12.7.6 and TypeScript 6.0.3, then runs 11 checks. They use only Node.js and NestJS; no pool library, queue or database is needed.

| Example | Limit | Failure or cancellation | Files |
| --- | --- | --- | --- |
| Parallel stock lookups | 4 calls in flight for each request | The first failure or a caller abort stops new calls, aborts the running ones and waits for them | `bounded.ts` |
| Prime counting in worker threads | Fixed threads, fixed waiting line, time for each task | Full pool: `503`. Stuck or aborted task: its thread is ended and replaced | `worker-pool.ts`, `prime.worker.ts`, `app.ts` |
| Row export | Batches of 100, at most 2 read ahead in the test | A failed destination or an abort stops reading | `export.ts` |

The tests also close the application with one running and one waiting request, and check that both get their answer.

## Limits

- Work in progress is lost if the process stops. Use a durable queue when it must survive.
- The lookup limit applies to each `findAll()` call, not to the whole instance or to other replicas.
- A lookup that ignores its `AbortSignal` delays the rejection until it ends.
- The export leaves partial output after a failure; the caller must discard it.
- Prime counting stands in for real CPU work. Nothing here measures speed or memory.

Guidance: [processing and concurrency](../../skills/nestjs-features-performance/references/processing-concurrency.md).
