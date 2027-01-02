# Drawings

Use this for the picture of a skill or a concept page. The home card, the page banner, the README card and the share image of one subject all show the same idea.

## Values

- **Background:** one full-size `<rect>` in the skill's tile color.
- **Objects:** paper cut-outs in `#FDFCF8`, with slightly uneven edges. One accent in clay `#D97757`; on a clay tile, leave the accent out.
- **Lines:** ink `#141413`, round ends and joins. About 7.5 wide in an 800 by 520 drawing, 5 to 6.5 for details, 6 in a banner.
- **Fonts:** none. A drawing has no text.
- **Idea:** one action or one object, at most about five things. Leave room at the edges; a hand may enter from the right.

| File in `docs/public/skills/` | Size | Use |
| --- | --- | --- |
| `scene-<route>.svg` | 800 by 520 | Home card, README card, covers |
| `wide-<route>.svg` | 1200 by 526 | The first, wider home card |
| `banner-<route>.svg` | 1200 by 420 | Top of the skill page, with the skill's wallpaper |
| `scene-<concept>.svg` | 800 by 520 | The drawing of a concept page, for its share image |
| `banner-<concept>.svg` | 1200 by 420 | Top of the concept page, with the `wall-traces` wallpaper |
| `scene-home.svg` | 960 by 800 | Top of the home page |

## Add a drawing

1. Write the idea as one sentence. It becomes `picture`, the banner's description, in the `skills` list of `scripts/sync-docs.mjs`.
2. Copy the closest existing `scene-*.svg` and keep its first line, with the new color.
3. Draw the shapes first and the lines after them. Write each line exactly in this order, so the line drawing finds it. The hand-filled shape after the stroke is optional:

   ```svg
   <path d="M220 130 L350 131" fill="none" stroke="#141413" stroke-width="7.53" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M220 126 L350 128 L350 134 L220 133Z" fill="#141413"/>
   ```

4. Put the lines at the top level of the file, not inside a `<g>`. The order in the file is the order they are drawn in.
5. Make the banner: the same drawing in the middle of 1200 by 420, over the skill's wallpaper at 22 percent white (see `wallpapers.md`).
6. Run `npm run docs:lines`. It adds the line drawing to every cover, and running it again changes nothing.
7. Make the share image with `images.md`.

## Add a concept page cover

`<concept>` is the file name of the page in `docs/concepts/` without `.md`. `npm run test:covers` fails for a page without these pictures.

1. Take the tile color of the skill that owns the topic in `docs/rules/index.md`:

   | Page | Drawing | Tile |
   | --- | --- | --- |
   | `dependency-injection` | A hand plugs a part into a socket | Architecture, mist |
   | `modules-and-boundaries` | Rooms with one door each | Architecture, mist |
   | `events-queues-outbox` | Envelopes wait in a tray and one leaves | Architecture, mist |
   | `request-lifecycle` | A request passes a row of gates | Features & Performance, sky |
   | `interceptors` | A line wraps a block on its way in and out | Features & Performance, sky |
   | `testing-boundaries` | A switch lights one lamp | Features & Performance, sky |

2. Draw `scene-<concept>.svg` with steps 2 to 4 above. For a hand, copy the lines of a hand from an existing banner.
3. Make `banner-<concept>.svg`: the same drawing at 81 percent, over the `wall-traces` paths.
4. Run `npm run docs:lines`, then make `cover-<concept>.png` with `images.md`.
5. Copy the `<picture>` block and the `cover:` frontmatter from another concept page, and change the names and both descriptions. The block goes before the small line above the title, and replaces the wallpaper strip there.

## Update a drawing

1. Change the scene, the banner and the `wide-` version together, and the share image after them.
2. Change only shapes and paths. Leave the `<style id="wait">` block, `class`, `pathLength` and `--i` to the script.
3. Run `npm run docs:lines` again.

Some files carry a `<metadata>` block with a content credential. Keep it. It was signed for the file as first made, so a checker reports the edited file as changed since then.

## Checks

- `npm run test:covers` fails when a line does not draw or has no reduced-motion fallback, and when a concept page lacks its banner, alt text or share image.
- `npm run test:home-icons` fails when a card or banner is missing.
- Look at the card at 375 px, where it is cropped, and at the banner on the skill page.
- No script, no link to another file, and under about 80 KB.
