import type { Meta, StoryObj } from '@storybook/sveltekit';
import Icon from './Icon.svelte';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An icon component using Flowbite Svelte Icons with size and color variants.'
      }
    }
  },
  argTypes: {
    name: {
      control: { type: 'select' },
      options: [
        'check', 'x-mark', 'exclamation-triangle', 'information-circle',
        'eye', 'eye-slash', 'user', 'envelope', 'lock-closed', 'magnifying-glass',
        'plus', 'minus', 'chevron-down', 'chevron-up', 'chevron-left', 'chevron-right'
      ],
      description: 'Name of the icon'
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Size of the icon'
    },
    color: {
      control: { type: 'select' },
      options: ['current', 'primary', 'secondary', 'success', 'warning', 'error', 'gray'],
      description: 'Color of the icon'
    },
    solid: {
      control: { type: 'boolean' },
      description: 'Whether to use solid or outline variant'
    },
    decorative: {
      control: { type: 'boolean' },
      description: 'Whether the icon is decorative (hidden from screen readers)'
    },
    'aria-label': {
      control: { type: 'text' },
      description: 'Aria label for accessibility'
    }
  },
  tags: ['autodocs']
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'check'
  }
};

export const Solid: Story = {
  args: {
    name: 'check',
    solid: true
  }
};

export const AllSizes: Story = {
  args: {
    name: 'check'
  }
};

export const AllColors: Story = {
  args: {
    name: 'check'
  }
};

export const StatusIcons: Story = {
  args: {
    name: 'check',
    color: 'success'
  }
};

export const NavigationIcons: Story = {
  args: {
    name: 'chevron-down'
  }
};

export const WithAriaLabel: Story = {
  args: {
    name: 'check',
    'aria-label': 'Success indicator'
  }
};

export const Decorative: Story = {
  args: {
    name: 'check',
    decorative: true
  }
};
