import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';

const homePages = ['', 'fa/', 'fr/', 'ja/', 'zh-CN/'];
const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const exists = (path) => access(new URL(path, root)).then(() => true, () => false);

// Cards are matched by link and order, because titles are translated. The first card is wider than the others.
const skills = ['git-publication', 'professional-engineering', 'code-audit', 'feature-audit', 'architecture', 'oop-patterns', 'features-performance', 'upgrade-roadmap'];
const picture = (slug) => (slug === 'git-publication' ? `/skills/wide-${slug}.svg` : `/skills/scene-${slug}.svg`);

async function readBuiltPage(path) {
  try {
    return await read(`docs/.vitepress/dist/${path}index.html`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

// The page asks for the line drawing, and only when the reader has not asked for less motion.
const drawsOnce = (html, source) => html.includes(`<source media="(prefers-reduced-motion: no-preference)" srcset="/nestjs-skills${source}#draw"`);
const countOf = (text, part) => text.split(part).length - 1;
const heroAlts = new Set();
let builtPages = 0;
for (const path of homePages) {
  const page = `docs/${path}index.md`;
  const homePage = await read(page);
  const hero = homePage.match(/^  image:\n    src: (.+)\n    alt: (.+)$/m);
  assert.equal(hero?.[1], '/skills/scene-home.svg', `${page} should open with the home drawing`);
  heroAlts.add(hero[2]);

  const features = homePage.match(/^features:\n([\s\S]*?)^---$/m)?.[1] ?? '';
  const cards = features.split(/^  - /m).slice(1);
  assert.equal(cards.length, skills.length, `${page} should define one card per skill`);
  for (const [index, card] of cards.entries()) {
    const slug = skills[index];
    const label = `${page} card ${index + 1} (${slug})`;
    assert.equal(card.match(/^    link: (.+)$/m)?.[1].split('/').filter(Boolean).at(-1), slug, `${label} should link to its skill`);
    assert.equal(card.match(/^      src: (.+)$/m)?.[1], picture(slug), `${label} should show its own drawing`);
    assert.match(card, /^      alt: ''$/m, `${label} drawing should be hidden from screen readers, because the title says the same`);
    assert.match(card, /^      wrap: true$/m, `${label} drawing needs the box that gives it its height`);
    assert.doesNotMatch(card, /linkText/, `${label} is one link as a whole`);
    const svg = await read(`docs/public${picture(slug)}`);
    const [, width, height] = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.equal(card.match(/^      width: (.+)$/m)?.[1], width, `${label} should reserve the drawing's width`);
    assert.equal(card.match(/^      height: (.+)$/m)?.[1], height, `${label} should reserve the drawing's height`);
  }

  const builtPage = await readBuiltPage(path);
  if (!builtPage) continue;
  builtPages += 1;
  for (const source of ['/skills/scene-home.svg', ...skills.map(picture)]) {
    assert.equal(countOf(builtPage, `src="/nestjs-skills${source}"`), 1, `built ${page} should show ${source} once`);
  }
  assert.ok(drawsOnce(builtPage, '/skills/scene-home.svg'), `built ${page} should draw the home drawing`);
}
assert.equal(heroAlts.size, homePages.length, 'every language should describe the home drawing in its own words');
assert.ok(builtPages === 0 || builtPages === homePages.length, 'a site build should include every home page');

for (const slug of skills) {
  for (const file of [`banner-${slug}.svg`, `cover-${slug}.png`]) {
    assert.ok(await exists(`docs/public/skills/${file}`), `docs/public/skills/${file} should exist`);
  }
  const page = await readBuiltPage(`reference/${slug}/`);
  if (!page) continue;
  assert.match(page, new RegExp(`<img class="skill-cover" src="/nestjs-skills/skills/banner-${slug}\\.svg" alt="[^"]+"`), `${slug} should open with its banner`);
  assert.ok(drawsOnce(page, `/skills/banner-${slug}.svg`), `${slug} should draw its banner`);
  for (const name of ['property="og:image"', 'name="twitter:image"']) {
    assert.equal(countOf(page, `<meta ${name} `), 1, `${slug} should have one ${name} tag`);
    assert.ok(page.includes(`<meta ${name} content="https://amirtaherkhani.github.io/nestjs-skills/skills/cover-${slug}.png">`), `${slug} should share its own cover`);
  }
}

// A wrong address in the theme fails silently in the browser, so check every file the CSS asks for.
const themeCss = await read('docs/.vitepress/theme/custom.css');
const assets = new Set([...themeCss.matchAll(/url\('(\/[^']+)'\)/g)].map(([, asset]) => asset));
for (const asset of assets) assert.ok(await exists(`docs/public${asset}`), `custom.css asks for ${asset}`);
for (const folder of ['art', 'fonts']) {
  const files = (await readdir(new URL(`docs/public/${folder}/`, root))).filter((file) => !file.endsWith('.txt'));
  for (const file of files) assert.ok(assets.has(`/${folder}/${file}`), `docs/public/${folder}/${file} is not used by custom.css`);
}

console.log(`Verified ${skills.length} skill drawings on ${homePages.length} home pages, their banners and share images, and ${assets.size} theme files${builtPages ? ', in source and built HTML' : ''}.`);
