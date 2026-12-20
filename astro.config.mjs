import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Vercel: biarkan `site` diganti dengan domain Anda, tanpa `base`.
// GitHub Pages (project site): tambahkan  base: '/nama-repo'  dan
// site: 'https://username.github.io'
export default defineConfig({
  site: 'https://zidane-ramadhan.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
