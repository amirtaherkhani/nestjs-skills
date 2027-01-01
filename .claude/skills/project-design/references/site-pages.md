# Docs site pages

Use this for the home page and the theme: layout, styles, navigation, footer. For the text inside a docs page, use `content-layout.md`.

## Values

- **Colors and fonts:** the shared tables in `SKILL.md`. Write `var(--vp-c-...)` or `var(--ns-...)`, not a hex value, so dark mode works.
- **Widths:** home content 1200 px, docs text 760 px.
- **Breakpoints:** 640, 960 and 1280 px. Below 640 px is the phone layout.
- **Home title:** 44 px on phones, 60 px from 640 px, `clamp(46px, 5vw, 64px)` from 960 px. Persian, Japanese and Chinese have their own smaller sizes beside each rule.
- **Home section title:** 34 px, 44 px from 960 px.
- **Corners:** 24 px on large pictures, 16 px on cards, 12 px on code and notes, 8 px on buttons.
- **Cards:** two columns from 640 px. From 960 px the grid has 12 columns: the first card takes 7, the second 5, the rest 4 each.

## Files

| Part | File |
| --- | --- |
| Home page text, one per language | `docs/index.md`, `docs/fa/index.md`, `docs/fr/index.md`, `docs/ja/index.md`, `docs/zh-CN/index.md` |
| Styles | `docs/.vitepress/theme/custom.css` |
| Hero picture, page frame | `docs/.vitepress/theme/Layout.vue` |
| Footer | `docs/.vitepress/theme/SiteFooter.vue` |
| Row of modules | `docs/.vitepress/theme/ModuleRow.vue` and `docs/.vitepress/theme/art/modules.svg` |
| Navigation, sidebar, share tags | `docs/.vitepress/config.mts` |
| Pictures the styles use | `docs/public/art/` |

## Add a skill card

1. Make the drawing with `drawings.md`: `docs/public/skills/scene-<route>.svg`.
2. Add a `features:` entry to all five home pages, in the same position. Copy a neighbor, keep `alt: ''`, `wrap: true`, `width: 800` and `height: 520`, and do not add `linkText`.
3. Add the route to the `skills` list in `scripts/test-home-icons.mjs`, in the same position.
4. Check the grid at 960 px and wider. The rows after the first hold three cards, so a ninth card leaves a gap: change the spans in `custom.css` with it.
5. On phones each card crops its picture to a narrow strip. If the important part is cut, add an `object-position` rule beside the others.

## Add a home section

1. Write it in `docs/index.md` inside `.home-content`, as a `.part` with a title and a text column.
2. Put its styles under the "Home, below the skills" comment in `custom.css`. Use `inset-inline`, `margin-inline` and `text-align: start`, so Persian mirrors by itself.
3. Add the same section to the four translations.

## Update

1. Find the rule by its comment heading in `custom.css` and change it there. Do not add a second rule that overrides it.
2. If you change a color, change its `:root` and `.dark` values together and check text contrast: at least 4.5 to 1.
3. If you change a size, look at the Persian, Japanese and Chinese rules beside it.

## Checks

- `npm run docs:build`, then `npm run test:home-icons` and `npm run test:docs-locales`.
- Every file in `docs/public/art/` and `docs/public/fonts/` must be used by `custom.css`, or the test fails.
- In a browser: five languages, light and dark, 375 and 1280 px, and no sideways scrolling.
