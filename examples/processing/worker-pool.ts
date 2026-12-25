import { Inject, Injectable, OnApplicationShutdown } from '@nestjs/common';
import { join } from 'node:path';
import { Worker } from 'node:worker_threads';

export interface PoolOptions { threads: number; maxWaiting: number; taskTimeoutMs: number }
export const POOL_OPTIONS = Symbol('POOL_OPTIONS');

// The pool cannot take or finish the task. Transport code decides what the caller sees.
export class PoolUnavailableError extends Error {}

interface Task {
  limit: number;
  signal?: AbortSignal;
  settle(error: unknown, count?: number): void;
}

@Injectable()
export class PrimePool implements OnApplicationShutdown {
  private readonly threads = new Set<Worker>();
  private readonly idle: Worker[] = [];
  private readonly running = new Map<Worker, Task>();
  private readonly waiting: Task[] = [];
  private readonly pending = new Set<Promise<unknown>>();
  private closed = false;

  constructor(@Inject(POOL_OPTIONS) private readonly options: PoolOptions) {}

  get load() {
    return { threads: this.threads.size, running: this.running.size, waiting: this.waiting.length };
  }

  count(limit: number, signal?: AbortSignal): Promise<number> {
    if (signal?.aborted) return Promise.reject(signal.reason);
    if (this.closed) return Promise.reject(new PoolUnavailableError('Pool is closed'));
    // A free slot is taken in the same tick, so anything beyond the running tasks is a waiting one.
    if (this.running.size + this.waiting.length >= this.options.threads + this.options.maxWaiting) {
      return Promise.reject(new PoolUnavailableError('Pool is full'));
    }
    const result = new Promise<number>((resolve, reject) => {
      const onAbort = () => this.cancel(task, signal!.reason);
      const task: Task = {
        limit, signal,
        settle: (error, count) => {
          signal?.removeEventListener('abort', onAbort);
          if (error === undefined) resolve(count!); else reject(error);
        },
      };
      signal?.addEventListener('abort', onAbort, { once: true });
      this.waiting.push(task);
    });
    this.pending.add(result);
    const forget = () => { this.pending.delete(result); };
    result.then(forget, forget);
    this.dispatch();
    return result;
  }

  // Nest closes the HTTP server before this hook, so running requests have already been answered.
  // In onModuleDestroy the pool would be gone while those requests still need it.
  async onApplicationShutdown(): Promise<void> {
    this.closed = true;
    for (const task of this.waiting.splice(0)) task.settle(new PoolUnavailableError('Pool is closed'));
    await Promise.allSettled(this.pending); // Bounded: every running task has a timeout.
    await Promise.all([...this.threads].map(thread => thread.terminate()));
  }

  private dispatch(): void {
    while (this.waiting.length > 0) {
      const thread = this.idle.pop() ?? (this.threads.size < this.options.threads ? this.spawn() : undefined);
      if (!thread) return;
      this.start(thread, this.waiting.shift()!);
    }
  }

  private start(thread: Worker, task: Task): void {
    const timer = setTimeout(
      () => this.stop(thread, new PoolUnavailableError('Task timed out')), this.options.taskTimeoutMs);
    const settle = task.settle;
    task.settle = (error, count) => { clearTimeout(timer); settle(error, count); };
    this.running.set(thread, task);
    thread.postMessage(task.limit);
  }

  private spawn(): Worker {
    const thread = new Worker(join(__dirname, 'prime.worker.js'));
    this.threads.add(thread);
    thread.on('message', (count: number) => {
      const task = this.running.get(thread);
      if (!task) return; // Stopped just before its result arrived.
      this.running.delete(thread);
      this.idle.push(thread);
      task.settle(undefined, count);
      this.dispatch();
    });
    thread.on('error', error => this.release(thread, error));
    // Free the slot only when the thread has ended, so a replacement never exceeds the fixed size.
    thread.on('exit', () => {
      this.release(thread, new PoolUnavailableError('Worker thread stopped'));
      const index = this.idle.indexOf(thread);
      if (index >= 0) this.idle.splice(index, 1);
      this.threads.delete(thread);
      if (!this.closed) this.dispatch();
    });
    return thread;
  }

  private release(thread: Worker, error: unknown): void {
    const task = this.running.get(thread);
    this.running.delete(thread);
    task?.settle(error);
  }

  // Synchronous code never sees an AbortSignal; ending its thread is the only way to stop it.
  private stop(thread: Worker, reason: unknown): void {
    this.release(thread, reason);
    void thread.terminate();
  }

  private cancel(task: Task, reason: unknown): void {
    const index = this.waiting.indexOf(task);
    if (index >= 0) {
      this.waiting.splice(index, 1);
      task.settle(reason);
      return;
    }
    for (const [thread, running] of this.running) if (running === task) this.stop(thread, reason);
  }
}
