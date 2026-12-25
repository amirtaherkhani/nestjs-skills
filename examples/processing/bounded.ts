import { Inject, Injectable } from '@nestjs/common';

// Starts at most `limit` calls at once and keeps input order. The first failure or a caller abort
// stops new calls and signals the running ones; the promise settles only after those have ended.
export async function mapBounded<T, R>(
  items: readonly T[],
  limit: number,
  run: (item: T, signal: AbortSignal) => Promise<R>,
  signal?: AbortSignal,
): Promise<R[]> {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError('limit must be a positive integer');
  const failure = new AbortController();
  const stop = signal ? AbortSignal.any([signal, failure.signal]) : failure.signal;
  const results = new Array<R>(items.length);
  let next = 0;
  const lane = async () => {
    while (next < items.length) {
      stop.throwIfAborted();
      const index = next++;
      results[index] = await run(items[index], stop);
    }
  };
  const lanes = Array.from({ length: Math.min(limit, items.length) }, () =>
    lane().catch(error => { failure.abort(error); throw error; }));
  const settled = await Promise.allSettled(lanes);
  if (settled.some(result => result.status === 'rejected')) throw stop.reason;
  return results;
}

export interface StockSource { find(sku: string, signal: AbortSignal): Promise<number> }
export const STOCK_SOURCE = Symbol('STOCK_SOURCE');
export const MAX_PARALLEL_LOOKUPS = 4;

@Injectable()
export class StockLookup {
  constructor(@Inject(STOCK_SOURCE) private readonly source: StockSource) {}

  findAll(skus: readonly string[], signal?: AbortSignal): Promise<number[]> {
    return mapBounded(skus, MAX_PARALLEL_LOOKUPS, (sku, stop) => this.source.find(sku, stop), signal);
  }
}
