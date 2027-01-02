// Checks that the saved design page still says what the site's styles and pictures say. Run by `npm test`.
// With `--out <folder>` it also writes the page and its pictures there: the files to preview and to publish (.claude/rules/design-sync.md).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pagePath = '.claude/skills/project-design/assets/design-page.html';
const text = (path) => readFileSync(join(root, path), 'utf8');
const pictures = (page) => [...new Set(page.match(/docs\/[\w./-]+\.(?:svg|png|webp)/g))];

function imageSize(path) {
  const file = readFileSync(join(root, path));
  if (path.endsWith('.png')) return `${file.readUInt32BE(16)} × ${file.readUInt32BE(20)}`;
  if (path.endsWith('.svg')) return file.toString().match(/<svg[^>]*viewBox="\S+ \S+ (\S+ \S+)"/)[1].replace(' ', ' × ');
  // shortcut: reads only the plain WebP format the samples use, add VP8L and VP8X when a sample needs them.
  assert.equal(file.toString('latin1', 12, 16), 'VP8 ', `${path}: this WebP format is not supported by the check`);
  return `${file.readUInt16LE(26) & 0x3fff} × ${file.readUInt16LE(28) & 0x3fff}`;
}

/** Every difference between the page and the repository, as readable lines. */
function differences(page) {
  const css = text('docs/.vitepress/theme/custom.css');
  const themed = (selector) => Object.fromEntries([...css.match(new RegExp(`^${selector} \\{(.*?)^\\}`, 'ms'))[1]
    .matchAll(/(--[\w-]+): (#[0-9a-f]+);/gi)].map(([, name, value]) => [name, value.toLowerCase()]));
  const light = themed(':root');
  const dark = { ...light, ...themed('\\.dark') };
  const ground = (route) => text(`docs/public/skills/scene-${route}.svg`).match(/<rect[^>]*fill="(#\w+)"/)[1].toLowerCase();
  const found = [];
  const same = (what, actual, expected) => { if (actual !== expected) found.push(`${what}: the page says ${actual}, the repository says ${expected}`); };

  // A missing picture would stop every later check, so it comes first.
  for (const path of pictures(page)) if (!existsSync(join(root, path))) found.push(`${path}: no such file`);
  if (found.length) return found;

  // Colors: the page's own variables, then each swatch and wallpaper, then any other color it uses.
  for (const [, name, first, second] of page.matchAll(/(--(?:vp|ns)-[\w-]+):(?:light-dark\()?(#\w+)(?:,(#\w+)\))?/g)) {
    same(`${name}, light`, first, light[name]);
    same(`${name}, dark`, second ?? first, dark[name]);
  }
  const known = new Set(css.toLowerCase().match(/#[0-9a-f]{6}\b/g));
  for (const [, name, body] of page.matchAll(/<figure data-color="([^"]+)">(.*?)<\/figure>/gs)) {
    const [owner, mode] = name.split(' ');
    const expected = owner.startsWith('--') ? (mode === 'dark' ? dark : light)[owner] : ground(owner);
    for (const color of body.match(/#[0-9a-f]{6}\b/gi) ?? ['no color']) same(name, color, expected);
    known.add(expected);
  }
  for (const color of new Set(page.match(/#[0-9a-f]{6}\b/gi))) if (!known.has(color)) found.push(`${color}: not a color of the site`);

  // Fonts: every font of the site is named with its weights, and the page uses no other.
  const fonts = new Map([...css.matchAll(/@font-face \{ font-family: '?([^;']+)'?; font-weight: ([\d ]+);/g)].map(([, name, weight]) => [name, weight.split(' ')]));
  for (const [name, weight] of fonts) same(`${name} weight`, page.match(new RegExp(`${name} (\\d{3}(?: to \\d{3})?)`))?.[1], weight.join(' to '));
  for (const [, name, weights] of page.matchAll(/family=([\w+]+):wght@([\d;]+)/g)) {
    const [from, to = from] = fonts.get(name.replaceAll('+', ' ')) ?? [];
    for (const weight of weights.split(';')) if (!(weight >= from && weight <= to)) found.push(`${name} ${weight}: not a font of the site`);
  }
  for (const [, name] of page.matchAll(/font(?:-family)?:(?!inherit)[^;}"]*?("[^"]+"|[A-Z]\w+)/g)) {
    if (!fonts.has(name.replaceAll('"', ''))) found.push(`${name}: not a font of the site`);
  }

  // Sizes: in the image tags, in the captions, and in the text, where a data-size span names the file.
  for (const [, src, width, height] of page.matchAll(/<img src="([^"]+)"(?: width="(\d+)" height="(\d+)")?/g)) same(src, `${width} × ${height}`, imageSize(src));
  const sizes = (src, part) => { for (const size of part.match(/\d+ × \d+/g) ?? []) same(`size of ${src}`, size, imageSize(src)); return ''; };
  const rest = page.replace(/<figure[^>]*><img src="([^"]+)".*?<\/figure>/gs, (figure, src) => sizes(src, figure))
    .replace(/<span data-size="([^"]+)">(.*?)<\/span>/g, (_, src, size) => sizes(src, size));
  for (const size of rest.match(/\d+ ?(?:×|x|by) ?\d+/g) ?? []) found.push(`${size}: put this size in a data-size span, so it can be checked`);

  const release = page.match(/Matches v(\d+\.\d+\.\d+)</)?.[1];
  if (!release || !text('CHANGELOG.md').includes(`\n## [${release}]`)) found.push(`"Matches v<x.y.z>": ${release ?? 'missing'} is not a release in CHANGELOG.md`);
  return found;
}

const page = text(pagePath);
assert.deepEqual(differences(page), [], `${pagePath} differs from the repository`);

// The check itself notices one wrong value of each kind.
for (const [right, wrong] of [
  ['--vp-c-bg:light-dark(#faf9f5', '--vp-c-bg:light-dark(#f0eee6'], ['#1f1e1d)', '#141413)'], ['<code>#8b87dd', '<code>#d97757'], ['.plate.dark{background:#141413', '.plate.dark{background:#000000'],
  ['Newsreader 400', 'Newsreader 500'], ['JetBrains+Mono:wght@400', 'JetBrains+Mono:wght@800'], ['font:400 17px/1.6 "Hanken Grotesk"', 'font:400 17px/1.6 "Inter"'],
  ['width="1000" height="420"', 'width="1600" height="672"'], ['</b>1000 × 420', '</b>1600 × 672'], ['webp">1000 × 420', 'webp">1600 × 672'], ['scene-home.svg', 'scene-gone.svg'], ['Matches v', 'Matches v9'],
]) {
  assert.ok(page.includes(right), `the self-check looks for ${right}, which is no longer on the page`);
  assert.notDeepEqual(differences(page.replace(right, wrong)), [], `the check misses ${right} changed to ${wrong}`);
}

// The live page's link stays out of a public repository. New files count before they are committed.
const search = spawnSync('git', ['grep', '--untracked', '-liE', 'claude\\.ai/([a-z]+/)*artifacts?/[a-z0-9]'], { cwd: root, encoding: 'utf8' });
assert.equal(search.status, 1, search.status === 0 ? `a claude.ai artifact link is in: ${search.stdout}` : `git grep failed: ${search.error ?? search.stderr}`);

const out = process.argv[2] === '--out' ? process.argv[3] : null;
if (out) {
  assert.ok(!existsSync(out), `${out} exists already; name a new folder`);
  cpSync(join(root, pagePath), join(out, 'index.html'));
  for (const path of pictures(page)) cpSync(join(root, path), join(out, path));
}
console.log(`Verified the design page: colors, fonts, ${pictures(page).length} pictures and their sizes, its release, and no artifact link.${out ? ` Written to ${out}.` : ''}`);
