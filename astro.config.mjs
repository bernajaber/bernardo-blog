import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bernardo.blog',
  markdown: {
    shikiConfig: {
      theme: 'css-variables',
    },
  },
});
