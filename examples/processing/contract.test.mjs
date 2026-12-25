import 'reflect-metadata';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { Writable } from 'node:stream';
import { test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';
import { NestFactory } from '@nestjs/core';
import request from 'supertest';

const load = name => createRequire(import.meta.url)(`../.build/processing/${name}.js`);
const { ProcessingModule } = load('app');
const { MAX_PARALLEL_LOOKUPS, StockLookup, mapBounded } = load('bounded');
const { EXPORT_BATCH_SIZE, RowExport } = load('export');
const { PoolUnavailableError, PrimePool } = load('worker-pool');

const SLOW = 50_000_000; // Far longer than any timeout below; every test that uses it stops it.
const until = async check => { while (!check()) await sleep(2); };

async function start(t, { pool = {}, stock = {}, rows = {} } = {}) {
  const app = await NestFactory.create(ProcessingModule.register({
    pool: { threads: 1, maxWaiting: 1, taskTimeoutMs: 10_000, ...pool }, stock, rows,
  }), { logger: false, abortOnError: false });
  t.after(() => app.close());
  return app;
}

// Stock lookups that stay open until released, and record what was started and aborted.
function heldStock(failOn) {
  const calls = { started: [], aborted: [], ended: 0, active: 0, peak: 0 };
  return { calls, async find(sku, signal) {
    calls.started.push(sku);
    calls.peak = Math.max(calls.peak, ++calls.active);
    try {
      await sleep(sku === failOn ? 5 : 20, undefined, { signal });
      if (sku === failOn) throw new Error('stock source failed');
      return sku.length;
    } catch (error) {
      if (signal.aborted && sku !== failOn) { calls.aborted.push(sku); await sleep(10); }
      throw error;
    } finally { calls.active--; calls.ended++; }
  } };
}
const skus = Array.from({ length: 12 }, (_, index) => 'x'.repeat(index + 1));

test('bounded calls keep input order and reach but never exceed the limit', async t => {
  const stock = heldStock();
  const app = await start(t, { stock });
  assert.deepEqual(await app.get(StockLookup).findAll(skus), skus.map(sku => sku.length));
  assert.equal(stock.calls.peak, MAX_PARALLEL_LOOKUPS);
  await assert.rejects(mapBounded([1], 0, async item => item), RangeError);
  assert.deepEqual(await mapBounded([], 2, async item => item), []);
});

test('the first failure starts no new call, aborts the running ones and waits for them', async t => {
  const stock = heldStock(skus[1]);
  const app = await start(t, { stock });
  await assert.rejects(app.get(StockLookup).findAll(skus), /stock source failed/);
  assert.equal(stock.calls.started.length, MAX_PARALLEL_LOOKUPS);
  assert.equal(stock.calls.aborted.length, MAX_PARALLEL_LOOKUPS - 1);
  assert.equal(stock.calls.active, 0, 'no call may outlive the rejected promise');
});

test('a caller abort stops bounded calls with the caller\'s reason', async t => {
  const stock = heldStock();
  const app = await start(t, { stock });
  const caller = new AbortController();
  const result = app.get(StockLookup).findAll(skus, caller.signal);
  caller.abort(new Error('client left'));
  await assert.rejects(result, /client left/);
  assert.equal(stock.calls.started.length, MAX_PARALLEL_LOOKUPS);
  assert.equal(stock.calls.active, 0);
});

test('the pool returns correct counts without exceeding its threads, and the main thread stays free', async t => {
  const pool = (await start(t, { pool: { threads: 2, maxWaiting: 10 } })).get(PrimePool);
  let turns = 0;
  const timer = setInterval(() => { turns++; assert.ok(pool.load.threads <= 2 && pool.load.running <= 2); }, 1);
  t.after(() => clearInterval(timer));
  const counts = await Promise.all([10, 100, 1000, 1_000_000, 1_000_000].map(limit => pool.count(limit)));
  assert.deepEqual(counts, [4, 25, 168, 78_498, 78_498]);
  assert.ok(turns > 0, 'timers must run while primes are counted');
});

test('a full pool answers 503 at once and keeps the accepted work', async t => {
  const app = await start(t);
  await app.init();
  const pool = app.get(PrimePool);
  const stop = new AbortController();
  const running = assert.rejects(pool.count(SLOW, stop.signal), /test over/);
  const waiting = pool.count(100);
  const response = await request(app.getHttpServer()).get('/primes?limit=10');
  assert.equal(response.status, 503);
  assert.deepEqual(pool.load, { threads: 1, running: 1, waiting: 1 });
  stop.abort(new Error('test over'));
  await running;
  assert.equal(await waiting, 25);
  assert.deepEqual((await request(app.getHttpServer()).get('/primes?limit=10').expect(200)).body, { count: 4 });
  for (const limit of ['0', '50000001', 'abc']) await request(app.getHttpServer()).get(`/primes?limit=${limit}`).expect(400);
});

test('a stuck task is stopped at its timeout and its thread is replaced', async t => {
  const pool = (await start(t, { pool: { taskTimeoutMs: 300 } })).get(PrimePool);
  const stuck = assert.rejects(pool.count(SLOW), error => error instanceof PoolUnavailableError && /timed out/.test(error.message));
  const next = pool.count(100);
  await stuck;
  assert.equal(await next, 25);
  assert.equal(pool.load.threads, 1);
});

test('an aborted waiting task never runs and frees its place', async t => {
  const pool = (await start(t)).get(PrimePool);
  const [first, second] = [new AbortController(), new AbortController()];
  const running = assert.rejects(pool.count(SLOW, first.signal), /first left/);
  const waiting = assert.rejects(pool.count(100, second.signal), /second left/);
  second.abort(new Error('second left'));
  await waiting;
  assert.deepEqual(pool.load, { threads: 1, running: 1, waiting: 0 });
  await assert.rejects(pool.count(100, second.signal), /second left/);
  first.abort(new Error('first left'));
  await running;
});

test('a thread that dies rejects its task and is replaced', async t => {
  const pool = (await start(t)).get(PrimePool);
  const lost = assert.rejects(pool.count(SLOW), /Worker thread stopped/);
  await Promise.all([...pool.threads].map(thread => thread.terminate()));
  await lost;
  assert.equal(await pool.count(100), 25);
});

test('shutdown answers running and waiting requests, then ends every thread', async t => {
  const app = await start(t);
  await app.listen(0, '127.0.0.1');
  const pool = app.get(PrimePool);
  const get = limit => fetch(`http://127.0.0.1:${app.getHttpServer().address().port}/primes?limit=${limit}`,
    { headers: { connection: 'close' } });
  const running = get(1_000_000);
  await until(() => pool.load.running === 1);
  const waiting = get(100);
  await until(() => pool.load.waiting === 1);
  await app.close();
  assert.deepEqual(await (await running).json(), { count: 78_498 });
  assert.deepEqual(await (await waiting).json(), { count: 25 });
  assert.equal(pool.load.threads, 0);
  await assert.rejects(pool.count(10), PoolUnavailableError);
});

function rowSource(total) {
  const source = { pages: 0, async page(after, size) {
    source.pages++;
    return Array.from({ length: Math.max(0, Math.min(size, total - after)) }, (_, i) => ({ id: after + i + 1, name: `row ${after + i + 1}` }));
  } };
  return source;
}

test('the export writes every row and reads at most two batches ahead of a slow destination', async t => {
  const rows = rowSource(EXPORT_BATCH_SIZE * 5 + 1);
  const app = await start(t, { rows });
  const written = [];
  let ahead = 0;
  const slow = new Writable({ highWaterMark: 1, async write(chunk, _encoding, done) {
    await sleep(5);
    ahead = Math.max(ahead, rows.pages - written.length);
    written.push(chunk.toString());
    done();
  } });
  await app.get(RowExport).writeTo(slow);
  const ids = written.join('').trim().split('\n').map(line => JSON.parse(line).id);
  assert.deepEqual(ids, Array.from({ length: EXPORT_BATCH_SIZE * 5 + 1 }, (_, index) => index + 1));
  assert.equal(written.length, 6);
  assert.ok(ahead <= 2, `read ${ahead} batches ahead`);
});

test('a failed destination or a caller abort stops reading the source', async t => {
  const rows = rowSource(EXPORT_BATCH_SIZE * 1000);
  const app = await start(t, { rows });
  const broken = new Writable({ highWaterMark: 1, write(_chunk, _encoding, done) { done(new Error('disk full')); } });
  await assert.rejects(app.get(RowExport).writeTo(broken), /disk full/);
  assert.ok(rows.pages <= 2);

  rows.pages = 0;
  const caller = new AbortController();
  const slow = new Writable({ highWaterMark: 1, write(_chunk, _encoding, done) { setTimeout(done, 5); } });
  const result = app.get(RowExport).writeTo(slow, caller.signal);
  await until(() => rows.pages === 3);
  caller.abort();
  await assert.rejects(result, { name: 'AbortError' });
  assert.ok(slow.destroyed);
  const read = rows.pages;
  await sleep(30);
  assert.equal(rows.pages, read);
});
