import type { Meta, StoryObj } from '@storybook/sveltekit';
import Label from './Label.svelte';

const meta = {
  title: 'Atoms/Label',
  component: Label,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A label component for form fields with accessibility support.'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the label'
    },
    required: {
      control: { type: 'boolean' },
      description: 'Whether the field is required'
    },
    for: {
      control: { type: 'text' },
      description: 'ID of the associated input element'
    }
  },
  tags: ['autodocs']
} satisfies Meta<Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: () => 'Default Label'
  }
};

export const Required: Story = {
  args: {
    required: true,
    children: () => 'Required Field'
  }
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: () => 'Small Label'
  }
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: () => 'Large Label'
  }
};

export const WithFor: Story = {
  args: {
    for: 'input-example',
    children: () => 'Email Address'
  }
};
