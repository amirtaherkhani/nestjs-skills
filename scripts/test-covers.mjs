import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { buildCover, layouts } from './build-cover.mjs';
import { coverFolder, drawLines, isCover } from './draw-lines.mjs';

const count = (text, pattern) => [...text.matchAll(pattern)].length;
const covers = (await readdir(coverFolder)).filter(isCover);
assert.ok(covers.length >= 30, 'the home page, eight cards, eight skill pages and six concept pages have a cover');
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
// "Dependency" is about 5.4 times as wide as its font size, and the text column is 510 wide.
assert.ok(Number((await buildCover({ scene: 'scene-dependency-injection', title: 'Dependency' })).match(/font-size="(\d+)" font-family="Newsreader"/)[1]) * 5.4 <= layouts.share.text, 'a title should not touch the picture');
assert.match(drawLines('<svg><path d="M0 0H9" fill="none" stroke="#141413"/></svg>'), /class="line"/, 'a line without a hand-made shape should draw too');
assert.throws(() => drawLines('<svg><path d="M0 0" fill="#fff"/></svg>'), /no ink line/);

// Concept pages are written by hand, so each one names its own pictures. A new page without them fails here.
const root = new URL('../', import.meta.url);
const ifThere = (path, encoding) => readFile(new URL(path, root), encoding).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
});
const concepts = (await readdir(new URL('docs/concepts/', root))).filter((file) => file.endsWith('.md')).map((file) => file.slice(0, -3));
assert.ok(concepts.length >= 6, 'the six concept pages should be checked');
for (const slug of concepts) {
  const page = `docs/concepts/${slug}.md`;
  const markdown = await readFile(new URL(page, root), 'utf8');
  const banner = `/skills/banner-${slug}.svg`;
  const [, frontmatter, body] = markdown.match(/^---\n(.*?)\n---\n(.*)$/s);
  const alt = body.match(/^\s*<picture>\n<source media="\(prefers-reduced-motion: no-preference\)" srcset="([^"]+)">\n<img class="skill-cover" src="([^"]+)" alt="([^"]+)" width="1200" height="420">\n<\/picture>\n/);
  assert.ok(alt, `${page} should open with its banner, with alt text and a still version for reduced motion`);
  assert.deepEqual([alt[1], alt[2]], [`${banner}#draw`, banner], `${page} should draw its own banner`);
  assert.ok(covers.includes(`banner-${slug}.svg`) && covers.includes(`scene-${slug}.svg`), `${page} needs banner-${slug}.svg and scene-${slug}.svg`);
  assert.match(await readFile(new URL(`banner-${slug}.svg`, coverFolder), 'utf8'), /viewBox="0 0 1200 420"/, `banner-${slug}.svg should be 1200 by 420`);

  const share = frontmatter.match(/^cover:\n  image: (.+)\n  alt: "(.+)"$/m);
  assert.equal(share?.[1], `/skills/cover-${slug}.png`, `${page} should name its share image in "cover"`);
  assert.ok(share[2].endsWith(alt[3]), `${page} should describe the same drawing in its share image`);
  const png = await ifThere(`docs/public${share[1]}`);
  assert.ok(png, `docs/public${share[1]} should exist`);
  assert.deepEqual([png.toString('latin1', 1, 4), png.readUInt32BE(16), png.readUInt32BE(20)], ['PNG', 1200, 630], `cover-${slug}.png should be a 1200 by 630 PNG`);

  const built = await ifThere(`docs/.vitepress/dist/concepts/${slug}.html`, 'utf8');
  if (!built) continue;
  assert.ok(built.includes(`srcset="/nestjs-skills${banner}#draw"`), `built ${slug} should draw its banner`);
  for (const name of ['property="og:image"', 'name="twitter:image"']) {
    assert.deepEqual(built.match(new RegExp(`<meta ${name} content="[^"]*"`, 'g')), [`<meta ${name} content="https://amirtaherkhani.github.io/nestjs-skills${share[1]}"`], `built ${slug} should share its own cover`);
  }
}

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

console.log(`Verified the line drawing of ${covers.length} covers, the pictures of ${concepts.length} concept pages and the cover builder in ${Object.keys(layouts).length} sizes.`);
