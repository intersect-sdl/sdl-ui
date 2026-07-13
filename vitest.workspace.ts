import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineWorkspace } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

const dirname =
  typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/writing-tests/test-addon
export default defineWorkspace([
  'vite.config.ts',
  {
    extends: 'vite.config.ts',
    resolve: {
      conditions: ['browser'],
    },
    ssr: {
      noExternal: [],
    },
    build: {
      rollupOptions: {
        external: [
          /^@sdl\/rdf(\/.*)?$/,
          'keycloak-js',
          /^prosemirror-.*/,
          'rdflib',
          'svelte-collapse',
          'xml2js',
          'd3',
          /^d3-.*/,
          'echarts',
          /^echarts\/.*/,
          '@xyflow/svelte',
          /^@xyflow\/.*/,
        ],
      },
    },
    test: {
      name: 'unit',
      environment: 'jsdom',
      globals: true,
      include: ['tests/**/*.{test,spec}.{ts,js}'],
      setupFiles: ['tests/setup.ts'],
    },
  },
  {
    extends: 'vite.config.ts',
    plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/writing-tests/test-addon#storybooktest
      storybookTest({ configDir: path.join(dirname, '.storybook') }),
    ],
    test: {
      name: 'storybook',
      browser: {
        enabled: true,
        headless: true,
        name: 'chromium',
        provider: 'playwright'
      },
      setupFiles: ['.storybook/vitest.setup.ts'],
    },
  },
]);
