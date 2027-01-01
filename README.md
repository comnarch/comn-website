# COMN Architects website

Built with [Astro](https://astro.build). Content comes from Sanity (project `emw1jnbv`, "COMN website"; the previous site has its own project, which this one never touches), hosting is Vercel.

    npm install
    npm run dev                  # reads Sanity
    CONTENT=local npm run dev    # uses content/content.json only

- `src/pages`: one file per page. `src/components`: photo, card, accordion.
- `src/lib/content.js`: gathers the content. Anything Sanity doesn't have yet comes from `content/content.json`.
- `src/scripts/motion.js`: every animation, including the change from page to page.
- `src/lib/drawings.js`: the expertise drawings.
- `studio/`: the Sanity editor, built into the site at `/editor`.

**Search:** pages carry `noindex` until the Vercel production environment has `SITE_LIVE=yes`. Set it at launch.

Online, pages are remade from Sanity at most once a minute, when someone visits. No rebuild is needed after publishing.
