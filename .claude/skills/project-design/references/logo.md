# Logo

Use this when you place the NS logo or need it in another size. The logo's shape is fixed: this guide is about using it.

## Values

| Part | Light surface | Dark surface |
| --- | --- | --- |
| N | `#C8643F` | `#D9744E` |
| S | `#1F1B18` | `#F3ECE1` |
| Disc | `#EDE2D0` | `#3A322B` |
| Name beside it | `#141413` | `#FAF9F5` |

- **Font of the name:** Hanken Grotesk 600, drawn as paths in the lockup files.
- **Sizes:** 34 px in the navigation. Use the `icon-small` files for browser tabs.

## Files in `docs/public/brand/`

| File | Use |
| --- | --- |
| `nestjs-skills-lockup-light.svg`, `-dark.svg` | Logo with the name, 266 by 60: covers, slides, headers |
| `nestjs-skills-mark-light.svg`, `-dark.svg` | The NS alone, cropped close |
| `nestjs-skills-icon-light.svg`, `-dark.svg` | The NS in a square: navigation, avatar |
| `nestjs-skills-icon-small-light.svg`, `-dark.svg` | Browser tab |
| `nestjs-skills-icon-light-<size>.png`, `-dark-<size>.png` | 32, 64, 180 and 512 px, where SVG does not work |

"Light" means for a light surface.

## Add the logo somewhere

1. Use the lockup where there is room for the name, and the mark or icon where the name is already beside it.
2. Pick the light or dark file by the surface behind it, not by the time of day or the page's theme name.
3. Leave empty space around it, at least as wide as the N's first stroke. Put no box, shadow or outline behind it.
4. Reference the file. Do not paste its paths into a page.

## Add a size

1. Open the matching SVG in a browser at the new size, save a PNG with a transparent background, and name it like the others.
2. Add both the light and the dark file, and use them in the same change.

## Update

The shape changes only when the maintainer asks for a new logo in an issue. Such a change replaces every file above, the home drawing, the README covers and `social-cover.png` together.

## Checks

- `npm run docs:build`, then look at the navigation and the browser tab in light and dark mode.
- The disc, the N and the S have the values above, and nothing is stretched.
