# Image generation

Use this for share images, release images, the GitHub social preview and article covers. Build them with the script from drawings the project already has. Use an AI tool only to find an idea for a new drawing.

## Values

| Layout | Size | Use | Sample |
| --- | --- | --- | --- |
| `share` | 1200 by 630 | Link preview of a page | `docs/public/skills/cover-architecture.png` |
| `social` | 1200 by 600 | GitHub social preview | `docs/assets/samples/github-social-preview.webp` |
| `article` | 1000 by 420 | DEV article | `docs/assets/samples/article-sample.webp` |
| `release` | 1200 by 630 | Release post | `docs/assets/samples/release-sample.webp` |

- **Colors:** page `#FAF9F5`, title `#141413`, second text `#3D3D3A`. The tile takes its color from the drawing. `release` fills the whole image with it.
- **Fonts:** Newsreader 400 for the title, Hanken Grotesk for the rest. The script puts both inside the file.
- **Corners:** 24 px on the picture tile.

## Files

| Image | Place |
| --- | --- |
| Skill share image | `docs/public/skills/cover-<route>.png` |
| Concept page share image | `docs/public/skills/cover-<concept>.png` |
| Site share image | `docs/public/brand/social-cover.png` |
| Design samples | `docs/assets/samples/` |
| Article cover | `articles/` |

## Add an image

1. Pick a layout and a drawing from `docs/public/skills/` (`scene-*` or `wide-*`).
2. Build the SVG. A `|` starts a new line:

   ```bash
   node scripts/build-cover.mjs --layout share --scene scene-architecture --title "Architecture|& Principles" --lede "The smallest structure that|protects real boundaries." --out cover.svg
   ```

   `release` shows `--kicker "NestJS Skills 2.14"` in place of the logo.
3. Link previews need a PNG. Any installed Chrome makes one, with the window set to the layout's size:

   ```bash
   google-chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=cover.png "file://$PWD/cover.svg"
   ```

4. Open the PNG. The script estimates the title's width, so check that no word touches the tile.
5. Name the image in the page's `cover:` frontmatter, with `image` and `alt`. `docs/concepts/interceptors.md` is an example. Skill pages get theirs from `scripts/sync-docs.mjs`.

The cover fonts hold Latin letters only, and the script refuses other text.

## Update an image

1. Build it again with the same layout and drawing, and the new words.
2. Save it under the same name. A name that changes breaks links people already shared.
3. Keep share images still: link previews show one fixed picture.

## Ideas from an AI image tool

The result is a sketch to look at. Never put it on the site, in the README or in a cover. Draw the chosen idea again as SVG with `drawings.md`. Put no private detail, real person, or other company's logo in a prompt.

Fill in the brackets and keep the rest:

```text
Flat editorial illustration of [one action, such as: a hand moves one block to a row of steps].
One solid background, [tile color and hex]. Objects are simple paper cut-outs in warm white #FDFCF8 with slightly uneven straight edges.
One small accent in clay #D97757. All lines are hand-drawn ink, #141413, the same medium thickness, with round ends.
At most five objects, large, with empty space around them. Seen straight from the front.
No text, no letters, no logo, no gradient, no shadow, no texture, no 3D, no outline around the paper shapes.
Landscape, 800 by 520.
```

Ready actions for the first bracket:

- **Testing:** a finger presses a switch and one lamp on a board lights up.
- **Queues:** three envelopes wait in a line in front of a small window.
- **Security:** a hand puts one key on a hook, the other hooks are empty.
- **Caching:** a hand takes a card from a short stack beside a tall cabinet.

For a wide banner, change the last line to "Landscape, 1200 by 420, the drawing in the middle third" and use the same action.

Reject a sketch that has more than one idea, needs words to make sense, or shows an egg, a nest, a bird or a cat: those belong to other brands or to the old look.

## Checks

- `npm run test:covers` covers the script, and the share image of every concept page.
- The image is readable at 400 px wide, and the title matches the page it stands for.
