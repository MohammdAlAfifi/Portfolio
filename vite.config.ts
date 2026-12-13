import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repo from https://mohammdalafifi.github.io/Portfolio/
// and publishes the main branch /docs folder, so the build outputs there.
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio/',
  build: { outDir: 'docs' },
});
