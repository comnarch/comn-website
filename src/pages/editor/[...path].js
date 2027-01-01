/* The Sanity editor is one page that handles every address under /editor itself. `npm run editor` makes it. */
const found = import.meta.glob('/src/generated/editor.html', { query: '?raw', import: 'default', eager: true });
const html = Object.values(found)[0];
export const getStaticPaths = () => [];
export const GET = () => html
  ? new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
  : new Response('The editor is not built here.', { status: 404 });
