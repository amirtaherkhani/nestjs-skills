import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const homePages = ['', 'fa/', 'fr/', 'ja/', 'zh-CN/'];
const themeCss = await readFile(new URL('../docs/.vitepress/theme/custom.css', import.meta.url), 'utf8');
// Cards are matched by link and order, because titles are translated.
const expectedIcons = [
  { name: 'fa-code-branch', slug: 'git-publication', viewBox: '0 0 448 512' },
  { name: 'fa-code', slug: 'professional-engineering', viewBox: '0 0 576 512' },
  { name: 'fa-magnifying-glass', slug: 'code-audit', viewBox: '0 0 512 512' },
  { name: 'fa-route', slug: 'feature-audit', viewBox: '0 0 512 512' },
  { name: 'fa-cubes', slug: 'architecture', viewBox: '0 0 512 512' },
  { name: 'fa-puzzle-piece', slug: 'oop-patterns', viewBox: '0 0 512 512' },
  { name: 'fa-gauge-high', slug: 'features-performance', viewBox: '0 0 512 512' },
  { name: 'fa-stairs', slug: 'upgrade-roadmap', viewBox: '0 0 576 512' }
];

async function readBuiltPage(path) {
  try {
    return await readFile(new URL(`../docs/.vitepress/dist/${path}index.html`, import.meta.url), 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

let englishSvgs;
let builtPages = 0;
for (const path of homePages) {
  const page = `docs/${path}index.md`;
  const homePage = await readFile(new URL(`../${page}`, import.meta.url), 'utf8');
  const features = homePage.match(/^features:\n([\s\S]*?)^---$/m)?.[1] ?? '';
  const cards = features.split(/^  - /m).slice(1);
  assert.equal(cards.length, expectedIcons.length, `${page} should define one card per skill`);

  const svgs = cards.map((card, index) => {
    const { name, slug, viewBox } = expectedIcons[index];
    const label = `${page} card ${index + 1} (${slug})`;
    assert.equal(card.match(/^    link: (.+)$/m)?.[1].split('/').filter(Boolean).at(-1), slug, `${label} should link to its skill`);
    const found = card.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/g) ?? [];
    assert.equal(found.length, 1, `${label} should define one inline SVG icon`);
    const [svg] = found;
    assert.ok(svg.includes(`class="fa-icon ${name}"`), `${label} should use ${name}`);
    assert.ok(svg.includes(`viewBox="${viewBox}"`), `${label} should retain its source viewBox`);
    assert.match(svg, /aria-hidden="true"/, `${label} icon should be hidden from screen readers`);
    assert.match(svg, /focusable="false"/, `${label} icon should not receive keyboard focus`);
    assert.match(svg, /fill="currentColor"/, `${label} icon should inherit a theme-aware color`);
    assert.match(svg, /Font Awesome Free 7\.3\.1/, `${label} icon should preserve Font Awesome attribution`);
    return svg;
  });
  englishSvgs ??= svgs;
  assert.deepEqual(svgs, englishSvgs, `${page} should use the same icons as docs/index.md`);

  const builtPage = await readBuiltPage(path);
  if (!builtPage) continue;
  builtPages += 1;
  for (const { name } of expectedIcons) {
    assert.match(builtPage, new RegExp(`class="fa-icon ${name}"[^>]*aria-hidden="true"`), `${name} should render in the built ${page}`);
  }
  assert.equal([...builtPage.matchAll(/Font Awesome Free 7\.3\.1/g)].length, expectedIcons.length, `built ${page} should retain the Font Awesome attribution comments`);
}
assert.ok(builtPages === 0 || builtPages === homePages.length, 'a site build should include every home page');
assert.match(themeCss, /\.VPFeature \.icon \.fa-icon[\s\S]*?width:\s*20px;[\s\S]*?height:\s*20px;[\s\S]*?color:\s*var\(--vp-c-brand-1\);/);

console.log(`Verified ${expectedIcons.length} accessible inline Font Awesome icons on ${homePages.length} home pages in source${builtPages ? ' and built HTML' : ''}.`);
