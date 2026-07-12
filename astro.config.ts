import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  publicDir: './project/assets',
  build: {
    assets: '_assets',
  },
});
