// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.DEPLOY_TARGET === 'cf' ? 'https://tidy-home-co.pages.dev' : 'https://brpetrov.github.io',
  base: process.env.DEPLOY_TARGET === 'cf' ? undefined : '/tidy-home-co',
  vite: {
    plugins: [tailwindcss()],
  },
});
