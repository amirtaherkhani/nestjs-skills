import assert from 'node:assert/strict';
import { startMotion } from '../docs/.vitepress/theme/motion.mjs';

class ClassList extends Set {
  toggle(name, force = !this.has(name)) { if (force) this.add(name); else this.delete(name); }
}
class Element {
  classList = new ClassList();
  dataset = {};
  hidden = false;
  textContent = '';
  listeners = new Set();
  addEventListener(type, listener) { this.listeners.add(listener); }
  removeEventListener(type, listener) { this.listeners.delete(listener); }
  click() { for (const listener of [...this.listeners]) listener(); }
}
class Observer {
  static all = [];
  targets = new Set();
  constructor(callback) { this.callback = callback; Observer.all.push(this); }
  observe(element) { this.targets.add(element); }
  unobserve(element) { this.targets.delete(element); }
  disconnect() { this.targets.clear(); }
  show(target, { ratio = 1, height = 400, visible = true } = {}) {
    if (this.targets.has(target)) this.callback([{ target, isIntersecting: visible, intersectionRatio: ratio, intersectionRect: { height } }]);
  }
}

function page({ calm = false, stored = {}, storageFails = false } = {}) {
  Observer.all = [];
  const line = new Element();
  const wall = new Element();
  const button = Object.assign(new Element(), { hidden: true, dataset: { pause: 'Pause', play: 'Play' } });
  const found = { '[data-seen]': [line], '[data-drift]': [wall], '.motion-switch': [button] };
  globalThis.window = { matchMedia: () => ({ matches: calm }), IntersectionObserver: Observer };
  globalThis.IntersectionObserver = Observer;
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      if (storageFails) throw new Error('blocked');
      return { getItem: (key) => stored[key] ?? null, setItem: (key, value) => { stored[key] = value; } };
    }
  });
  const root = new Element();
  const stop = startMotion({ querySelectorAll: (selector) => found[selector] }, root);
  const [seen, near] = Observer.all;
  return { line, wall, button, root, stop, seen, near, stored };
}

{
  const { line, seen } = page();
  seen.show(line, { ratio: 0.1, height: 40 });
  assert.ok(!line.classList.has('is-seen'), 'a sliver on screen should not draw the line yet');
  seen.show(line, { ratio: 0.2, height: 260 });
  assert.ok(line.classList.has('is-seen'), 'a good strip of a tall part should draw its line');
  assert.equal(seen.targets.size, 0, 'a line is drawn once, then left alone');
}
{
  const { wall, near } = page();
  near.show(wall);
  assert.ok(wall.classList.has('is-near'), 'the wallpaper should move while it is on screen');
  near.show(wall, { visible: false });
  assert.ok(!wall.classList.has('is-near'), 'the wallpaper should rest off screen');
}
{
  const { button, root, stored } = page();
  assert.equal(button.hidden, false, 'the button should appear when something can move');
  assert.equal(button.textContent, 'Pause');
  button.click();
  assert.ok(root.classList.has('motion-off'), 'the button should stop the motion');
  assert.equal(button.textContent, 'Play');
  assert.ok(page({ stored }).root.classList.has('motion-off'), 'the next visit should remember the choice');
  button.click();
  assert.ok(!page({ stored }).root.classList.has('motion-off'), 'the choice can be taken back');
}
{
  const { button, root, line } = page({ calm: true });
  assert.equal(Observer.all.length + root.classList.size + line.classList.size, 0, 'nothing should happen when the reader asks for less motion');
  assert.equal(button.hidden, true, 'there is nothing to stop, so no button');
}
{
  const { button, root } = page({ storageFails: true });
  button.click();
  assert.ok(root.classList.has('motion-off'), 'the button should work when storage is blocked');
}
{
  const { button, seen, near, stop } = page();
  stop();
  assert.equal(seen.targets.size + near.targets.size + button.listeners.size, 0, 'leaving the page should clean everything up');
}

console.log('Verified docs motion: lines drawn once, a remembered stop button, reduced motion, blocked storage, and clean-up.');
