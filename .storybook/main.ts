import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
  stories: ["../lib/**/*.mdx", "../lib/**/*.stories.@(js|ts|svelte)"],
  addons: [
    "@storybook/addon-svelte-csf",
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-docs"
  ],
  framework: {
    name: "@storybook/sveltekit",
    options: {},
  },
  // staticDirs: ["../static"],
  // async viteFinal(config) {
  //   // Handle Node.js module compatibility issues
  //   config.define = {
  //     ...config.define,
  //     global: 'globalThis',
  //   };
    
  //   config.optimizeDeps = {
  //     ...config.optimizeDeps,
  //     include: ['xml2js'],
  //   };

  //   return config;
  // },
};
export default config;