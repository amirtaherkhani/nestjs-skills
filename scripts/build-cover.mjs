// Builds a still cover from one of the site's drawings, with the project's own logo, colors and fonts. The steps are in the
// image guide of .claude/skills/project-design. Example:
//   node scripts/build-cover.mjs --layout share --scene scene-architecture --title "Clear|boundaries" --lede "One line." --out cover.svg
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const read = (path, encoding = 'utf8') => readFile(new URL(`../docs/public/${path}`, import.meta.url), encoding);
const INK = '#141413';

// `picture` is [x, y, width, height]; `text` is the widest line; `end` is the baseline of the last line of text.
export const layouts = {
  share: { width: 1200, height: 630, picture: [605, 35, 560, 560], left: 64, top: 54, text: 510, end: 567, title: 104, lede: 28 },
  social: { width: 1200, height: 600, picture: [633, 33, 534, 534], left: 60, top: 50, text: 540, end: 540, title: 92, lede: 28 },
  article: { width: 1000, height: 420, picture: [577, 23, 400, 374], left: 43, top: 36, text: 510, end: 380, title: 72, lede: 20 },
  release: { width: 1200, height: 630, picture: [560, 120, 640, 416], left: 64, top: 84, text: 480, end: 568, title: 108, lede: 28, full: true }
};

const escapeXml = (text) => text.replace(/[&<>"]/g, (mark) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[mark]);

/** Title and lede break where the text has a `|`. */
export async function buildCover({ layout = 'share', scene, title, lede = '', kicker = 'NestJS Skills' }) {
  const plan = Object.hasOwn(layouts, layout) && layouts[layout];
  if (!plan) throw new Error(`unknown layout "${layout}": use ${Object.keys(layouts).join(', ')}`);
  if (!/^(?:scene|wide)-[a-z-]+$/.test(scene ?? '')) throw new Error('--scene is a drawing in docs/public/skills, such as scene-architecture');
  if (!title) throw new Error('--title is required');
  // shortcut: the saved title and text fonts hold Latin letters only; add the Arabic ones when a Persian cover is needed
  if (/[^\x20-\xFF\u2013-\u2026]/.test(title + lede + kicker)) throw new Error('the cover fonts hold Latin letters only');
  const titleLines = title.split('|');
  const ledeLines = lede ? lede.split('|') : [];
  // shortcut: widths are estimated from the letter count; look at the result, and use real font metrics if titles get clipped
  const widest = Math.max(...titleLines.map((line) => line.length));
  const size = Math.round(Math.min(plan.title, plan.text / (widest * 0.54)));
  if (ledeLines.some((line) => line.length * plan.lede * 0.5 > plan.text)) throw new Error('a lede line is too long: break it with |');

  const [drawing, lockup, serif, sans] = await Promise.all([read(`skills/${scene}.svg`), read('brand/nestjs-skills-lockup-light.svg'),
    read('fonts/newsreader-latin-400.woff2', 'base64'), read('fonts/hanken-grotesk-latin-var.woff2', 'base64')]);
  // A cover is a still picture of its own, so the line drawing and the source file's metadata stay behind.
  const inside = (svg) => svg.replace(/^.*?<svg\b[^>]*>/s, '').replace(/<\/svg>\s*$/, '').replace(/<(style|metadata)\b.*?<\/\1>/gs, '')
    .replace(/ (?:class|pathLength|style)="[^"]*"/g, '');
  const viewBox = (svg) => svg.match(/viewBox="([^"]+)"/)[1];
  const color = drawing.match(/<rect\b[^>]* fill="(#\w+)"/)[1];
  const [x, y, width, height] = plan.picture;

  const text = (lines, fontSize, lineHeight, end, attributes) => lines.map((line, index) =>
    `<text x="${plan.left}" y="${Math.round(end - (lines.length - 1 - index) * fontSize * lineHeight)}" font-size="${fontSize}" ${attributes}>${escapeXml(line)}</text>`).join('\n');
  const titleEnd = plan.end - (ledeLines.length ? ledeLines.length * plan.lede * 1.5 + plan.lede : 0);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${plan.width}" height="${plan.height}" viewBox="0 0 ${plan.width} ${plan.height}">
<style>@font-face{font-family:Newsreader;src:url(data:font/woff2;base64,${serif})}@font-face{font-family:'Hanken Grotesk';font-weight:400 700;src:url(data:font/woff2;base64,${sans})}</style>
<rect width="${plan.width}" height="${plan.height}" fill="${plan.full ? color : '#FAF9F5'}"/>
${plan.full ? '' : `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="24" fill="${color}"/>\n`}<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${viewBox(drawing)}">${inside(drawing)}</svg>
${plan.full
    ? text([kicker], 28, 1, plan.top, `font-family="Hanken Grotesk" font-weight="600" fill="${INK}"`)
    : `<svg x="${plan.left}" y="${plan.top}" width="${plan.width / 4.7}" height="${plan.width / 20.9}" viewBox="${viewBox(lockup)}">${inside(lockup)}</svg>`}
${text(titleLines, size, 1, titleEnd, `font-family="Newsreader" letter-spacing="${(-size * 0.015).toFixed(2)}" fill="${INK}"`)}
${text(ledeLines, plan.lede, 1.5, plan.end, 'font-family="Hanken Grotesk" fill="#3D3D3A"')}
</svg>
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const option = { type: 'string' };
  const { values: { out, ...cover } } = parseArgs({ options: { layout: option, scene: option, title: option, lede: option, kicker: option, out: option } });
  if (!out?.endsWith('.svg')) throw new Error('--out is the .svg file to write');
  await writeFile(out, await buildCover(cover));
  console.log(`Wrote ${out}`);
}
