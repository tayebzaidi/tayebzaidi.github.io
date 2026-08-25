// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tayebzaidi.com',
  integrations: [
    sitemap({
      // The 404 page has no business in a sitemap.
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
});
