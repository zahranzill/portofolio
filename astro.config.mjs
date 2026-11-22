// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://your-portfolio.vercel.app', // Update with your actual domain
  integrations: [
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Use Sharp for image optimization
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
