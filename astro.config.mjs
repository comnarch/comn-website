import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

/* Online, each page is made once and kept, then quietly remade from Sanity at most once a minute when someone visits.
   CONTENT or CONTENT_FIXTURE builds plain files instead, for working offline. */
const offline = process.env.CONTENT || process.env.CONTENT_FIXTURE;

export default defineConfig({
  site: 'https://www.comnarchitects.com',
  trailingSlash: 'never',
  ...(offline ? { build: { format: 'file' } } : { output: 'server', adapter: vercel({ isr: { expiration: 60 } }) }),
  /* the scroll and page-change motion is our own, in src/scripts/motion.js */
  prefetch: false
});
