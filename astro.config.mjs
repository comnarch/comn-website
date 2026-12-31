import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.comnarchitects.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  /* the scroll and page-change motion is our own, in src/scripts/motion.js */
  prefetch: false
});
