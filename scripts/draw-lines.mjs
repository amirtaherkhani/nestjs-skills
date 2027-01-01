// Lets the ink lines of every site cover draw themselves once. Run `npm run docs:lines` after adding or changing a cover.
// A cover is complete as it is. The page asks for motion in the address: `cover.svg#draw` draws the lines, `cover.svg#wait` keeps
// them back until the picture is on screen. Browsers do not reliably tell an SVG image that the reader wants less motion, so the page decides.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const coverFolder = new URL('../docs/public/skills/', import.meta.url);
export const isCover = (file) => /^(?:scene|wide|banner)-.+\.svg$/.test(file);

// A line is an even stroke, often with the same line filled in by hand right after it. The stroke draws; the hand-made shape takes over at the end.
const INK_LINE = /<path(?: class="line"[^>]*?)?( d="[^"]*" fill="none" stroke="#141413"[^>]*>\s*)(?:<path(?: class="ink"[^>]*?)?( d="[^"]*" fill="#141413"))?/g;
// The dash starts a little before the line, so its round end leaves no dot while it waits.
const STYLE = '<style id="wait">@media (prefers-reduced-motion:no-preference){#wait:target~:is(.line,.ink){opacity:0}'
  + '#draw:target>:is(.line,.ink){animation:line .9s cubic-bezier(.65,0,.35,1) calc(.2s + var(--i)*.12s) backwards}#draw:target>.ink{animation-name:ink}}'
  + '@keyframes line{from{stroke-dasharray:1 1.1;stroke-dashoffset:1.05}to{stroke-dasharray:1 1.1;stroke-dashoffset:0}}@keyframes ink{from,to{opacity:0}}</style>';

/** Adds the line drawing to one cover. Running it again changes nothing. */
export function drawLines(svg) {
  let lines = 0;
  const drawn = svg
    .replace(/<style id="wait">.*?<\/style>/s, '')
    .replace(INK_LINE, (_, stroke, shape) => {
      const order = `style="--i:${lines++}"`;
      return `<path class="line" pathLength="1" ${order}${stroke}${shape ? `<path class="ink" ${order}${shape}` : ''}`;
    })
    .replace(/<svg(?: id="draw")?([^>]*>)/, (_, rest) => `<svg id="draw"${rest}${STYLE}`);
  if (!lines) throw new Error('no ink line found: a line is a path with d, then fill="none" stroke="#141413"');
  return drawn;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const covers = (await readdir(coverFolder)).filter(isCover);
  for (const file of covers) {
    const svg = await readFile(new URL(file, coverFolder), 'utf8');
    await writeFile(new URL(file, coverFolder), drawLines(svg));
  }
  console.log(`${covers.length} covers draw their lines.`);
}
