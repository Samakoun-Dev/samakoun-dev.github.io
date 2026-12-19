// Configuration Astro du portfolio.
// `site` garde l'adresse actuelle : https://samakoun-dev.github.io
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://samakoun-dev.github.io',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
