// @ts-check
import { defineConfig } from 'astro/config';

// Served from https://gavindsturm.github.io/gavinsturm_portfolio/
// If this moves to a root address (gavindsturm.github.io, or a custom domain), delete `base`.
export default defineConfig({
  site: 'https://gavindsturm.github.io',
  base: '/gavinsturm_portfolio',
});
