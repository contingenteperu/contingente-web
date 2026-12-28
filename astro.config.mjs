import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://contingenteperu.github.io',
  base: '/contingente-web',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()]
  }
});