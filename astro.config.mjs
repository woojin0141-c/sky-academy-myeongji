import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import academy from './src/data/academy.json' with { type: 'json' };

export default defineConfig({
  site: academy.siteUrl,
  output: 'static',
  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) => !page.includes('/blog-kit'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
