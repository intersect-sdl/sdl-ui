import type { Meta, StoryObj } from '@storybook/sveltekit';
import Grid from './DataGrid.svelte';

//import rawData from "./Poplar_VOC_GWAS_Traits_V7.csv?raw";

import * as d3 from "d3";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta = {
  title: "Components/Grid",
  component: Grid,
//   tags: ["autodocs"],
//   argTypes: {
//   },
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
  },
} satisfies Meta<Grid>;

export default meta;
type Story = StoryObj<typeof meta>;


//const file = new File([rawData], "/Poplar_VOC_GWAS_Traits_V7.csv");
const csvData = await d3.csv("/Poplar_VOC_GWAS_Traits_V7.csv");



// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
	args: {
		data: csvData, 
		columns: csvData.columns
	}
};
