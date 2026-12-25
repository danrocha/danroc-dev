# danroc.dev

One static Astro page that reads like a short CV. All text is in `src/pages/index.astro`.

- No client JavaScript, analytics, CMS or extra pages.
- This repo is public. Put no personal details in it or on the page.
- The owner approves the page text. Do not reword it without being asked.
- The page is also a printed CV. Check the print preview after a layout change.
- `public/_redirects` sends the URLs of earlier sites to `/`.
- `public/_headers` keeps the `workers.dev` address out of search engines.

Check a change with `npm run typecheck` and `npm run build`.
