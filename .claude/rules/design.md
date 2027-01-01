# The design stays one family

Everything people see here shares one look: the docs site, `README.md`, articles, covers and the logo. This rule says when to use the `project-design` skill and what no session may change on its own.

## When to use the skill

- Use `.claude/skills/project-design/` before adding or changing a docs page's layout, a picture, a cover, the logo's place, a wallpaper or motion. Open only the guide for that part.
- Use the `update-docs` skill for which pages a release must change.
- Change a guide in the same pull request as the value it describes.

## What never changes without an issue that asks for it

| Part | Fixed |
| --- | --- |
| Logo | The shape of the N, the S and the disc, and their colors. Never redraw, stretch, outline or animate it. |
| Covers | Complete without motion. They draw once at most, and not at all with reduced motion. |
| Share images and `README.md` pictures | Still pictures. |
| Colors and fonts | The values in `docs/.vitepress/theme/custom.css` and the files in `docs/public/fonts/`. |
| File names in `docs/public/` | Other sites link to them. |

## What never appears

- Eggs, nests, straw or birds: they belong to an old look.
- The NestJS cat or another company's logo as part of our own pictures.
- Emoji in headings or pictures.
- A picture made by an AI tool as a finished file. Such a picture is a sketch to draw again.

## Limits

The skill makes files in the repository. It never publishes an article, uploads a social preview or changes a repository setting.
