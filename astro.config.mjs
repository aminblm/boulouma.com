import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://boulouma.com',
  // Canonical URLs have no trailing slash; the link helpers follow the same rule.
  trailingSlash: 'never',
  // `true` keeps HTML whitespace rules. Astro 7's default (`'jsx'`) strips
  // spaces between inline elements, which quietly mangles prose.
  compressHTML: true,
  integrations: [react(), mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
