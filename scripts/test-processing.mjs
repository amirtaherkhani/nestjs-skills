import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { rm } from 'node:fs/promises';
const root = fileURLToPath(new URL('..', import.meta.url));
await rm(new URL('../examples/.build/processing/', import.meta.url), { recursive: true, force: true });
const build = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'examples/processing/tsconfig.json'], {
  cwd: root, encoding: 'utf8', timeout: 30_000,
});
assert.equal(build.status, 0, build.stdout + build.stderr);
const tests = spawnSync(process.execPath, ['--test', '--test-reporter=tap', 'examples/processing/contract.test.mjs'], {
  cwd: root, encoding: 'utf8', timeout: 30_000,
});
assert.equal(tests.status, 0, `Processing contracts failed: ${tests.error ?? tests.status}\n${tests.stdout}\n${tests.stderr}`);
// The changelog, README and guide state this count; fail here when it drifts.
assert.match(tests.stdout, /# tests 11\b/);
console.log('processing: 11 tests; 0 failures verified.');
