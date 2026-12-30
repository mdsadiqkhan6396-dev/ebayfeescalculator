import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ebayfeescalculator.online',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
