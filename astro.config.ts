import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import config from './site.json';
import { getSite } from './src/site';

export default defineConfig({
  site: getSite(config.domain).url,
  output: 'static',
  integrations: [react()],
});
