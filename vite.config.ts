import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Served from https://sagynbek.github.io/automate-processes/
  base: '/automate-processes/',
  plugins: [react({ jsxRuntime: 'classic' })],
  resolve: { alias: { src: fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.ts' },
});
