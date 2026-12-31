import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base: the build works at a domain root and under /samiksha-portfolio/ on GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
});
