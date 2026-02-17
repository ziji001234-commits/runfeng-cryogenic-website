import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  // Production site URL
  site: 'http://huaxiascm.com',
  integrations: [tailwind(), sitemap(), react()],
  server: {
    port: 4321,
    host: true
  }
});
