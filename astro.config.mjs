import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ingles-para-criancas-jogando.pages.dev',
  integrations: [sitemap()],
});
