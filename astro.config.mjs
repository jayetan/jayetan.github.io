// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the root of the `jayetan.github.io` user site, so no `base` path is set.
export default defineConfig({
  site: 'https://jayetan.github.io',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
