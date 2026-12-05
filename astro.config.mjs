import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://npsintentionaltech.org',
  trailingSlash: 'always',
  // Keep the spaces between words and links that sit on separate lines in the page files.
  compressHTML: false,
});
