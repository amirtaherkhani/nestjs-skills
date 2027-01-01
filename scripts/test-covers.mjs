import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { buildCover, layouts } from './build-cover.mjs';
import { coverFolder, drawLines, isCover } from './draw-lines.mjs';

const count = (text, pattern) => [...text.matchAll(pattern)].length;
const covers = (await readdir(coverFolder)).filter(isCover);
assert.ok(covers.length >= 18, 'the home page, eight cards and eight skill pages have a cover');
for (const file of covers) {
  const svg = await readFile(new URL(file, coverFolder), 'utf8');
  const lines = count(svg, /fill="none" stroke="#141413"/g);
  const fix = `${file}: run npm run docs:lines`;
  assert.ok(lines > 0, `${file} should have ink lines`);
  assert.equal(count(svg, /<path class="line" pathLength="1" style="--i:\d+" d="[^"]*" fill="none" stroke="#141413"/g), lines, `every line should draw itself. ${fix}`);
  assert.doesNotMatch(svg, /stroke="#141413"[^>]*>\s*<path d="[^"]*" fill="#141413"/, `the hand-made shape of a line should wait for its line. ${fix}`);
  assert.match(svg, /^<svg id="draw"[^>]*><style id="wait">@media \(prefers-reduced-motion:no-preference\)\{/, `lines should draw only when motion is welcome. ${fix}`);
  const css = svg.match(/<style id="wait">(.*?)<\/style>/s)?.[1] ?? '';
  const calm = css.replace(/@media \(prefers-reduced-motion:no-preference\)\{(?:[^{}]*\{[^{}]*\})*\}/, '').replace(/@keyframes \w+\{(?:[^{}]*\{[^{}]*\})*\}/g, '');
  assert.equal(calm, '', `nothing outside the motion query may hide a line. ${fix}`);
  assert.doesNotMatch(css, /infinite/, `${file} should draw once, then stay still`);
  assert.equal(drawLines(svg), svg, `the line drawing should be up to date. ${fix}`);
}
assert.match(drawLines('<svg><path d="M0 0H9" fill="none" stroke="#141413"/></svg>'), /class="line"/, 'a line without a hand-made shape should draw too');
assert.throws(() => drawLines('<svg><path d="M0 0" fill="#fff"/></svg>'), /no ink line/);

for (const [layout, { width, height }] of Object.entries(layouts)) {
  const cover = await buildCover({ layout, scene: 'scene-oop-patterns', title: 'Ports & <adapters>|in practice' });
  assert.ok(cover.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"`), `${layout} should have its own size`);
  assert.ok(cover.includes('>Ports &amp; &lt;adapters&gt;</text>'), 'text should be escaped');
  assert.ok(cover.includes('#B9B9B3') && count(cover, /data:font\/woff2;base64,/g) === 2, `${layout} should carry the drawing's color and both fonts`);
  assert.doesNotMatch(cover, /animation|<metadata|<script|(?:href|src)="/, `${layout} should be still and need no other file`);
}
await assert.rejects(buildCover({ layout: 'poster', scene: 'scene-home', title: 'A' }), /unknown layout/);
await assert.rejects(buildCover({ scene: '../brand/x', title: 'A' }), /--scene/);
await assert.rejects(buildCover({ scene: 'scene-home', title: 'مرزها' }), /Latin/);
await assert.rejects(buildCover({ scene: 'scene-home', title: 'A', lede: 'word '.repeat(20) }), /too long/);

console.log(`Verified the line drawing of ${covers.length} covers and the cover builder in ${Object.keys(layouts).length} sizes.`);
