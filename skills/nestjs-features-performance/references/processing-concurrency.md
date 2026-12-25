# Processing and Concurrency

Use this to decide how a piece of work runs: on the event loop, in a worker thread, in another process or in a queue. Decide from the work itself, before naming a package.

## Start from the work

Ask in this order. The first "yes" decides.

| Question | Run it in | Why |
| --- | --- | --- |
| Must it survive a restart, or finish after the response? | A durable queue | Everything held in process memory is lost on a crash or deployment |
| Does it use CPU for longer than other requests can wait? | A fixed pool of worker threads, or a separate process | Synchronous code on the event loop delays every request on that instance |
| Does it wait on a database, a file or a network? | The event loop, with a concurrency limit | Node.js already waits without a thread per call; threads do not make waiting faster |

- Measure before calling work CPU-bound: compare event-loop delay with and without it, as [performance diagnosis](performance-diagnosis.md) describes.
- Work can need two answers. A PDF that must survive a restart needs a queue, and its consumer still needs a thread or process for the CPU part.
- Reduce the work first: a smaller page, a better algorithm or a cached result may remove the question.

## Compare the options

| Option | Bound it by | Cancel it by | At shutdown | It does not give you |
| --- | --- | --- | --- | --- |
| Async I/O | A deadline for each call | Passing an `AbortSignal` to a client that supports it | Await what is in flight | A limit on parallel calls |
| Bounded concurrency | Calls in flight for each request, and for the whole instance | Aborting the running calls and starting no new ones | Await the running calls | Protection across replicas: the total is the limit times the replicas |
| Stream or batches | Batch size and the destination's buffer | `pipeline()` with a signal | Abort, then discard the partial output | A result that is all or nothing |
| Worker thread pool | Threads, waiting tasks and time for each task | Ending the thread | Drain, then end the threads | Durability, or isolation from a process crash |
| Child process | Processes, time and output size | A signal, then a forced kill | Kill the child and its own children | Cheap start-up, or shared memory |
| Durable queue | Consumer concurrency, attempts and queue depth | A check inside the job | Stop taking jobs, then finish or release the current one | Exactly-once effects: the handler must be idempotent |

## Bound parallel I/O

`Promise.all(items.map(call))` starts every call at once, so the caller's input decides how many connections open. `Promise.all` also rejects on the first failure while the other calls keep running.

- Cap the number of items as well as the parallel calls. A limit of 4 on a million items is still a very long request.
- On the first failure, start no new call, abort the running ones, and wait for them to end. Otherwise they still use connections after the caller has its error.
- Choose the limit from the scarcest resource, usually the database pool or the provider's rate limit, and leave room for other requests.
- A limit inside one method applies to each call of that method. Share one limiter in a singleton provider when the instance as a whole must stay under a number.

## Move CPU work to a fixed pool

- Use a pool, not one worker per request. Start-up costs time, and unbounded threads move the overload from the event loop to the CPU and memory.
- Bound three things: threads, waiting tasks and time for each task. When the waiting line is full, refuse at once. Let the provider throw its own error, and map it to `503` in the transport layer.
- Start with fewer threads than the CPU quota of the container, so the event loop keeps a share, then measure.
- Synchronous code never sees an `AbortSignal`. To stop it, end the thread and replace it. Count the old thread until its `exit` event, or the pool exceeds its size.
- Messages are copied. For large binary data, transfer the `ArrayBuffer`, or pass a reference and let the thread read the data.
- A worker does not share Nest providers. Give it plain input and return plain output; keep authorization and persistence in the main thread.
- `resourceLimits` cover the JavaScript heap, not `ArrayBuffer` or native memory, so they do not replace a container memory limit.
- Asynchronous `crypto`, `zlib`, file-system calls and `dns.lookup()` already run in the libuv thread pool, which has 4 threads by default. Their synchronous versions block the event loop. Use the asynchronous version before building a pool.

Before choosing a pool library, test its limits with the options you will use. In `piscina` 5.4.0, `maxQueue` was not applied to tasks that carried an `AbortSignal`: with one thread and `maxQueue: 1`, all six submitted tasks were accepted.

## Use a child process for isolation

Choose a child process over a thread to run another program, or when native code may crash or leak. Pass arguments as an array to `execFile` or `spawn`, never through a shell string with user input. Bound its time and output. On Linux, killing a child does not end the processes it started, so stop the whole group.

## Stream large results in batches

- Read by cursor in fixed batches and hand them to `pipeline()` from `node:stream/promises`. It asks for more only when the destination can take it.
- Do not ignore the result of `write()` in a hand-written loop. Unread data then collects in memory.
- A failure in the middle leaves partial output. Write to a temporary name and rename it, or let the reader detect an incomplete file.

## Shut down in the right hook

Close an in-process pool in `onApplicationShutdown`, not in `onModuleDestroy`. Nest runs `onModuleDestroy` before it closes the HTTP server, so requests that still need the pool fail.

| Pool closes in | Request that is running | Request that is waiting |
| --- | --- | --- |
| `onModuleDestroy`, ending the threads | Fails | Fails |
| `onModuleDestroy`, draining first | Succeeds | Refused |
| `onApplicationShutdown` | Succeeds | Succeeds |

This was reproduced on NestJS 12.7.6 with Express, Fastify and `NodeAdapter`. The hooks run on a signal only after `app.enableShutdownHooks()`. Keep the longest task plus the waiting line shorter than the platform's termination grace period.

## Verify

- Assert the output, and that the peak number of parallel calls, threads or batches reaches the limit and never passes it.
- Fill the waiting line and assert an immediate refusal, while accepted work still finishes.
- Fail one call and assert that no new call starts and none is left running.
- Run a task that never ends, and assert that it is stopped and that the next task succeeds.
- Close the application with one running and one waiting request, and assert both responses.
- Measure event-loop delay under representative load before and after. A passing limit test says nothing about speed.

The [processing examples](https://github.com/amirtaherkhani/nestjs-skills/tree/main/examples/processing) implement bounded calls, a worker thread pool and a batched export with these tests.

## Boundaries

[Scaling and reliability](scaling-reliability.md) owns the queue decision, idempotency, retries and overload across replicas. [BullMQ workers](queue-workers.md) owns processors, locks and sandboxed processors. [Failure resilience](failure-resilience-testing.md) owns deadlines and cancellation contracts.

See the official Node.js documentation for [worker threads](https://nodejs.org/api/worker_threads.html), [child processes](https://nodejs.org/api/child_process.html), [streams](https://nodejs.org/api/stream.html) and [not blocking the event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop), and the NestJS [lifecycle events](https://docs.nestjs.com/fundamentals/lifecycle-events) and [queues](https://docs.nestjs.com/application/queues) chapters.
