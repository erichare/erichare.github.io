import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://erichare.me',
  trailingSlash: 'ignore',
  // The project page is gone, so old links go to the post about it.
  redirects: { '/projects/aeroza': '/blog/aeroza' },
  // Astro 7's default ('jsx') drops line breaks next to tags, which joins words to links.
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      wrap: true,
    },
  },
  build: {
    format: 'directory',
    assets: 'assets',
  },
  image: {
    responsiveStyles: true,
  },
});
