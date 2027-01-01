# README.md

Use this for the look of `README.md`. GitHub draws it, so there is no custom CSS and no site font in the text.

## Values

- **Cover:** `docs/assets/readme/readme-cover-light.svg` and `readme-cover-dark.svg`, 1280 by 560.
- **Path picture:** `docs/assets/readme/readme-path-light.svg` and `readme-path-dark.svg`, 1280 by 250.
- **Skill cards:** `docs/public/skills/scene-<route>.svg` in a two-column table, `width="100%"`.
- **Badges:** shields.io, `style=flat-square`, `labelColor=3D3D3A`, color `AE5F46`.
- **Fonts:** pictures use Newsreader for titles and Hanken Grotesk for text. All text in them is drawn as paths, because GitHub loads no fonts.
- **Colors:** the shared tables in `SKILL.md`. The dark cover has the dark page color and the same picture tile.

## Add a skill card

1. Make the drawing first with `drawings.md`.
2. Copy a `<td width="50%" valign="top">` cell and keep its order: linked drawing with `alt=""`, `<h3>` name, linked skill name in `<code>`, one sentence.
3. Keep two cells in a row.

## Add a picture

1. Save a light and a dark file in `docs/assets/readme/`, ending in `-light.svg` and `-dark.svg`.
2. Show them with the `<picture>` block used at the top of the file: two `<source>` lines and an `<img>` with the light one.
3. Describe what the picture shows in `alt`.

## Update

1. Change words in the text first. Redraw the cover only when its words or the logo changed, and change both files.
2. Headings are plain words without emoji. Other pages link to them, so search for the old link before you rename one.
3. Keep both README pictures still. The drawings shown here are the site's files, and without `#draw` in the address they do not move.

## Checks

- `npm run test:readme-marketplaces`.
- On GitHub, open the branch's `README.md` in light and dark mode and at a phone width.
