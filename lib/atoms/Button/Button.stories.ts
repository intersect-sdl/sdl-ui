import type { Meta, StoryObj } from '@storybook/sveltekit';
import Button from './Button.svelte';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'ghost'],
      description: 'The visual style of the button'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'The size of the button'
    },
    loading: {
      control: 'boolean',
      description: 'Whether to show a loading state'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled'
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
      description: 'The type of button'
    },
    text: {
      control: 'text',
      description: 'Text content of the button'
    }
  }
} satisfies Meta<Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    text: 'Primary Button',
    onClick: () => console.log('Primary button clicked')
  }
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    text: 'Secondary Button',
    onClick: () => console.log('Secondary button clicked')
  }
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    text: 'Tertiary Button'
  }
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    text: 'Ghost Button'
  }
};

export const WithIcon: Story = {
  args: {
    variant: 'primary',
    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
    text: 'Button with Icon'
  }
};

export const Loading: Story = {
  args: {
    variant: 'primary',
    loading: true,
    text: 'Loading...'
  }
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    text: 'Disabled Button'
  }
};

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
    text: 'Small Button'
  }
};

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
    text: 'Large Button'
  }
};
