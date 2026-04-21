import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [tailwindcss(), svelte()],
  resolve: {
    alias: {
      $lib: path.resolve(__dirname, "./lib"),
    },
  },
  build: {
    target: "esnext",
    outDir: "dist",
    lib: {
      entry: {
        index: path.resolve(__dirname, "./lib/index.ts"),
        views: path.resolve(__dirname, "./lib/views.ts"),
        features: path.resolve(__dirname, "./lib/features.ts"),
      },
      formats: ["es", "cjs"],
      fileName: (format, entryName) => `${entryName}.${format}.js`,
    },
    rollupOptions: {
      external: [
        "svelte",
        "svelte/internal",
        "@sveltejs/kit",
        "$app/environment",
        "$app/state",
        "$app/navigation",
        "@sdl/rdf",
        /^@sdl\/rdf\//,
        "d3",
        /^d3-.*/,
        "echarts",
        /^echarts\/.*/,
        "@xyflow/svelte",
        /^@xyflow\/.*/,
      ],
      output: {
        globals: {
          svelte: "svelte",
        },
      },
    },
    emptyOutDir: true,
  },
});