import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'path';

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    alias: {
      $lib: path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
    outDir: "dist",
    lib: {
      entry: path.resolve(__dirname, "./src/index.ts"),
      name: "ui",
      formats: ["es", "cjs"],
      fileName: (format) => `ui.${format}.js`,
    },
    rollupOptions: {
      external: ["svelte", "svelte/internal"],
      output: {
        globals: {
          svelte: "svelte",
        },
      },
    },
    emptyOutDir: true,
  },
});