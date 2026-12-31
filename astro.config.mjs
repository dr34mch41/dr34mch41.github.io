// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://dr34mch41.github.io',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    // @ts-expect-error Vite plugin type mismatch between astro's bundled vite and @tailwindcss/vite
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'tokyo-night',
      wrap: true,
    },
  },
});
