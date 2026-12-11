import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Astro 6-style lossless whitespace compression. The Astro 7 default ("jsx")
  // strips line-break whitespace next to text, which changes rendered spacing.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Vite 8 minifies CSS with Lightning CSS by default; keep esbuild so the
    // CSS output stays byte-identical to the Astro 6 / Vite 7 build.
    build: { cssMinify: 'esbuild' },
  },
  site: 'https://50goodsummers.com',
  trailingSlash: 'always',
    output: 'static',
  build: {
    assets: '_assets',
  },
});
