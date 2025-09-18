import type { Meta, StoryObj } from '@storybook/sveltekit';
import Spinner from './Spinner.svelte';

const meta = {
  title: 'Atoms/Spinner',
  component: Spinner,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A loading spinner component with size and color variants.'
      }
    }
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the spinner'
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'gray', 'white'],
      description: 'Color of the spinner'
    },
    'aria-label': {
      control: { type: 'text' },
      description: 'Aria label for accessibility'
    }
  },
  tags: ['autodocs']
} satisfies Meta<Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};

export const Small: Story = {
  args: {
    size: 'sm'
  }
};

export const Large: Story = {
  args: {
    size: 'lg'
  }
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl'
  }
};

export const Success: Story = {
  args: {
    color: 'success'
  }
};

export const Warning: Story = {
  args: {
    color: 'warning'
  }
};

export const Error: Story = {
  args: {
    color: 'error'
  }
};

export const White: Story = {
  args: {
    color: 'white'
  },
  parameters: {
    backgrounds: { default: 'dark' }
  }
};

export const CustomAriaLabel: Story = {
  args: {
    'aria-label': 'Processing your request'
  }
};
