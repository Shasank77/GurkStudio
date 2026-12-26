// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gurkstudio.com.au',
  // The sample sites are made-up businesses, so they stay out of the sitemap and search.
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/samples/') })],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
