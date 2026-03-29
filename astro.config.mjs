import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Replace with your actual GitHub Pages URL:
  //   If repo is named "username.github.io"  → site: 'https://username.github.io', no base needed
  //   If repo is named anything else          → site: 'https://username.github.io', base: '/repo-name'
  site: 'https://Kevin-Payan.github.io',
  base: '/unidad-medica',
  integrations: [tailwind()],
});
