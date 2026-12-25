import { parentPort } from 'node:worker_threads';

// Deliberately slow, synchronous work. On the main thread it would block every request.
function countPrimes(limit: number): number {
  let count = 0;
  for (let n = 2; n <= limit; n++) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
    if (prime) count++;
  }
  return count;
}

parentPort!.on('message', (limit: number) => parentPort!.postMessage(countPrimes(limit)));
