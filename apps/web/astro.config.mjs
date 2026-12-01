// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://francojs.github.io/makeupfersantander/
export default defineConfig({
  site: 'https://francojs.github.io',
  base: '/makeupfersantander',
  output: 'static',
  trailingSlash: 'ignore',
});
