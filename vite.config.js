import { defineConfig } from 'vite';

// Relative base so the built site works at any GitHub Pages subpath.
export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2020',
  },
  server: { host: '0.0.0.0', port: 5173 },
});
