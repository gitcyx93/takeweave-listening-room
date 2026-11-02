// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  // Set PUBLIC_SITE_URL to the final public origin when this project is deployed.
  ...(process.env.PUBLIC_SITE_URL ? { site: process.env.PUBLIC_SITE_URL } : {}),
  output: 'static',
  integrations: [react()],
});
