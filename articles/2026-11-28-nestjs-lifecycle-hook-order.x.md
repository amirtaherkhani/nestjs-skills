1/5
A NestJS provider injecting another provider does not mean the other provider's onModuleInit has finished. Constructor order is not hook order. The NestJS 12 migration guide warns hook order between dependent providers can change.

2/5
What the docs do promise: init hooks run module by module, deepest imported/global modules first, root last, each module awaited. Shutdown runs in reverse. Between providers in the same module, no order is documented.

3/5
I ran it on NestJS 11.2.7. Same module, implicit "pool.open" check in a sibling's onModuleInit: startup failed in both provider orders. Pool in an imported module: worked. One version, one run, an observation only.

4/5
Shutdown was quieter. Within one module, a flusher saw the pool open or closed depending on how I ordered the providers array. Nothing documents that. Fix: import the dependency's module, or await an explicit whenOpen() method.

5/5
Upgrading to 12? List every hook that assumes another provider is up, make the dependency explicit, test init and app.close() order on the target version. Write-up: <DEV URL>
