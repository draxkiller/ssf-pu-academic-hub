import { defineConfig } from 'astro/config';

// Astro configuration for SSF CUET Desk.
// Outputs pure static HTML/CSS with minimal JS for fast loading on slow connections.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'ignore',
});
