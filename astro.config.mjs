// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://marxvim.com',
  output: 'static',
  integrations: [sitemap()],
  build: {
    // Keep the lattice in its own inlined-free chunk so the HTML stays tiny.
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      target: 'es2022',
      // three.js is a known-large chunk, but it is lazily imported off the
      // critical path — the warning would be noise on every build.
      chunkSizeWarningLimit: 700,
    },
  },
});
