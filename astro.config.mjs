// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  output: 'static',
  // The site's public address. Used for the share image link.
  // Served from the root of the domain, so no `base` is needed.
  site: 'https://ringinthespring.com',
});
