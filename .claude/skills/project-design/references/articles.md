# Articles

Use this for the layout and cover of an article in `articles/`. The `article-writer` agent owns the text and its limits. Nothing here allows publishing: the maintainer does that.

## Values

- **Cover:** 1000 by 420, the size DEV shows. The sample is `docs/assets/samples/article-sample.webp`.
- **Cover colors:** page `#FAF9F5`, ink `#141413`, and the tile color of the skill the article is about.
- **Cover fonts:** Newsreader for the title, up to 72 px. The logo stands at the top left.
- **Title:** two lines, about 20 letters each at most.

## Files

| File | Name |
| --- | --- |
| Article | `articles/<YYYY-MM-DD>-<slug>.md` |
| Thread | `articles/<YYYY-MM-DD>-<slug>.x.md` |
| Cover | `articles/<YYYY-MM-DD>-<slug>.svg`, and `.png` for upload |

## Add an article

1. Write it as `.claude/agents/article-writer.md` says.
2. Open with the problem, then show code early. Use `h2` sections, short paragraphs, and one table or picture where it saves words.
3. Pick the drawing of the closest skill and build the cover:

   ```bash
   node scripts/build-cover.mjs --layout article --scene scene-oop-patterns --title "The outbox|pattern in NestJS" --out articles/<name>.svg
   ```

4. Make the PNG as `images.md` says, and look at it.

## Update an article

1. Keep the file name and date. Change the cover only when the title changes, with the same command.
2. After publishing, the maintainer adds the link to `docs/guide/publications.md` (see `update-docs`).

## Checks

- The title on the cover is the title of the article.
- The cover is readable at 400 px wide.
- The text holds no claim the repository does not prove.
