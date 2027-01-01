# Wallpapers

Use this for the quiet line patterns behind strips, tiles and banners.

## Values

- **Tile:** 480 by 480, repeats in both directions without a seam.
- **Lines:** 5 wide, round ends, no fill. Color and strength by version:

| Ending | Line | On |
| --- | --- | --- |
| `-paper.svg` | `#ffffff` at 42 percent | A colored tile |
| `-ink.svg` | `#141413` at 4.5 percent | The light page |
| `-dark.svg` | `#ffffff` at 4 percent | The dark page |

- **Shown size:** 300 px in page strips, 250 px in rule tiles, 360 px in wide bands.
- **Fonts:** none.

## Patterns

| Pattern | Belongs to | Folder |
| --- | --- | --- |
| `wall-traces` | Concepts, home bands | `docs/public/art/` |
| `wall-steps` | Guides, Upgrade Roadmap | `docs/public/art/` |
| `wall-signal` | Rules | `docs/public/art/` |
| `wall-hexes` | Architecture | `docs/public/art/` |
| `wall-links` | OOP & Design Patterns | `docs/public/art/` |
| `wall-load` | Features & Performance | `docs/public/art/` |
| `wall-branches` | Git Publication | `docs/assets/walls/` |
| `wall-braces` | Professional Engineering | `docs/assets/walls/` |
| `wall-checks` | Feature Audit | `docs/assets/walls/` |
| `wall-code` | Code Audit | `docs/assets/walls/` |

`docs/public/art/` holds only files the site's styles use, and a test checks that. `docs/assets/walls/` keeps the rest ready.

## Use a saved pattern on the site

1. Move the file from `docs/assets/walls/` to `docs/public/art/`.
2. Use it in `custom.css`, with a tile color behind it: `background: #eadbbc url('/art/wall-branches-paper.svg') center / 300px;`.
3. Update the table above.

## Add a pattern

1. Pick one small sign from the skill's own drawing, such as a hexagon or a checkbox.
2. Copy an existing `-paper.svg` and replace its paths. Repeat the sign in rows, with every second row moved by half a step.
3. A sign that crosses an edge must appear again at the opposite edge. Test it: show the file as a repeating background at 300 px and look for seams.
4. Name it `wall-<sign>-paper.svg`. Add `-ink` and `-dark` only when a page needs them.
5. In a banner, paste the same paths in a group with `opacity="0.22" stroke="#fff" stroke-width="5"`, as the other banners do.

## Update a pattern

1. Change every version of it, and the banners that carry a copy.
2. Keep the 480 by 480 tile, so the sizes in the styles stay right.

## Checks

- `npm run test:home-icons` finds a file that is missing or not used.
- Text on top stays easy to read, and no seam shows at 250, 300 and 360 px.
