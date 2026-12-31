# COMN Architects website

Built with [Astro](https://astro.build). Content comes from Sanity (project `6uk46kal`), hosting is Vercel.

    npm install
    npm run dev                  # reads Sanity
    CONTENT=local npm run dev    # uses content/content.json only

- `src/pages`: one file per page. `src/components`: photo, card, accordion.
- `src/lib/content.js`: gathers the content. Anything Sanity doesn't have yet comes from `content/content.json`.
- `src/scripts/motion.js`: every animation, including the change from page to page.
- `src/lib/drawings.js`: the expertise drawings.
- `studio/`: the Sanity editor. New fields are optional, so the previous site can keep reading the same content.

**Search:** pages carry `noindex` until the Vercel production environment has `SITE_LIVE=yes`. Set it at launch.
