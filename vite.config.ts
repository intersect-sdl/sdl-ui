import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [svelte(), tailwindcss()],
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