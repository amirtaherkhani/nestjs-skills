# Motion

Use this for anything that moves on the docs site. Motion shows how a thing is made or connected. It runs once and then rests.

## Values

- **Curve:** `cubic-bezier(0.65, 0, 0.35, 1)`, `--ns-draw` in the styles.
- **Cover line:** 0.9 s each, starting 0.2 s in and 0.12 s apart. A whole cover takes under 3 s.
- **Long lines on the home page:** 1.6 s, and 2.4 s for the engineering model.
- **Hover:** 0.2 s for color, 0.4 s for movement.
- **The one thing that moves by itself:** the wallpaper of the install panel, 24 s, only on screen, with a button to stop it.
- **Colors, fonts and sizes:** motion changes none of them. Every part rests in its finished design, listed in `SKILL.md`.

## Files

| Part | File |
| --- | --- |
| What starts and when | `docs/.vitepress/theme/motion.mjs` |
| Page styles, under "Motion" | `docs/.vitepress/theme/custom.css` |
| Line drawing inside the covers | `scripts/draw-lines.mjs`, run with `npm run docs:lines` |
| Hero | `docs/.vitepress/theme/Layout.vue` |
| Skill page banners | `scripts/sync-docs.mjs` |

## How a cover draws

A cover file is complete as it is. The address asks for more:

| Address | Result |
| --- | --- |
| `scene-home.svg` | Complete and still: README, no JavaScript, reduced motion |
| `scene-home.svg#draw` | Draws its lines once |
| `scene-code-audit.svg#wait` | Shapes only, until its card is on screen |

- The hero and the banners stand at the top, so a `<source media="(prefers-reduced-motion: no-preference)">` asks for `#draw` right away.
- The cards start on `#wait`, and `motion.mjs` changes them to `?draw#draw` when they are seen. The `?draw` loads the file a second time, because a picture that waited has a clock that already ran.
- The page checks reduced motion, because Chrome does not pass that setting on to an SVG image. The query inside the file is a second guard.

Limit: printing the home page before scrolling down shows the unseen cards without their lines.

## Add motion

1. Ask what the motion explains. If the answer is "nothing", leave it out.
2. Build the finished, still version first.
3. For a cover, run `npm run docs:lines` and use one of the addresses above. For a page part, add `data-seen` and write the styles under `.motion`, starting from `:not(.is-seen)`.
4. Hide or move things only under `.motion` or inside a keyframe. The `motion` class is never set for readers who asked for less.
5. Anything that runs longer than five seconds or repeats needs the `<MotionSwitch />` button and `data-drift`.

## Update motion

1. Change cover timing in `scripts/draw-lines.mjs`, then run `npm run docs:lines`. Never edit the style block inside a cover.
2. Change page timing under "Motion" in `custom.css`.
3. Update the values above.

## Checks

- `npm run test:motion` and `npm run test:covers`.
- In a browser: load the home page and watch the hero, scroll to the cards, open a skill page. Then turn on reduced motion and reload: everything is complete at once.
- Turn JavaScript off: nothing is missing.
