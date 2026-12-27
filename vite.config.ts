import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  // Beim Beitreten wartet main.ts auf die Verbindung (await auf oberster Ebene)
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  test: { include: ['tests/**/*.test.ts'] },
});
