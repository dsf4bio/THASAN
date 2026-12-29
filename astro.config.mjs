import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://thasan.eu',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  // niente script o caratteri incorporati nelle pagine: la CSP accetta solo file del sito
  vite: { build: { assetsInlineLimit: 0 } },
});
