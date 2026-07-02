import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sushi.top',
  output: 'static',
  server: { port: 3001 },
  integrations: [],
  vite: {
    plugins: []
  }
});