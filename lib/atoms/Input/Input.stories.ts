import type { Meta, StoryObj } from '@storybook/sveltekit';
import Input from './Input.svelte';

const meta = {
  title: 'Atoms/Input',
  component: Input,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A versatile input component built on Flowbite-Svelte with full accessibility support.'
      }
    }
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'error', 'success'],
      description: 'Visual style variant of the input'
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input'
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
      description: 'HTML input type'
    },
    value: {
      control: { type: 'text' },
      description: 'Input value'
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text'
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the input is disabled'
    },
    readonly: {
      control: { type: 'boolean' },
      description: 'Whether the input is readonly'
    },
    required: {
      control: { type: 'boolean' },
      description: 'Whether the input is required'
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    },
    helpText: {
      control: { type: 'text' },
      description: 'Help text to display'
    }
  },
  tags: ['autodocs']
} satisfies Meta<Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter your text...',
    value: ''
  }
};

export const WithValue: Story = {
  args: {
    value: 'Sample text',
    placeholder: 'Enter your text...'
  }
};

export const Small: Story = {
  args: {
    size: 'sm',
    placeholder: 'Small input...',
    value: ''
  }
};

export const Large: Story = {
  args: {
    size: 'lg',
    placeholder: 'Large input...',
    value: ''
  }
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'Enter your email...',
    value: ''
  }
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter your password...',
    value: ''
  }
};

export const WithError: Story = {
  args: {
    variant: 'error',
    value: 'invalid@email',
    error: 'Please enter a valid email address',
    placeholder: 'Enter your email...'
  }
};

export const WithSuccess: Story = {
  args: {
    variant: 'success',
    value: 'user@example.com',
    placeholder: 'Enter your email...'
  }
};

export const WithHelpText: Story = {
  args: {
    helpText: 'Your password must be at least 8 characters long',
    type: 'password',
    placeholder: 'Enter your password...',
    value: ''
  }
};

export const Required: Story = {
  args: {
    required: true,
    placeholder: 'This field is required...',
    value: ''
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Disabled input',
    placeholder: 'This input is disabled'
  }
};

export const Readonly: Story = {
  args: {
    readonly: true,
    value: 'Readonly input value',
    placeholder: 'This input is readonly'
  }
};

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: 'Enter a number...',
    value: ''
  }
};

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Search...',
    value: ''
  }
};
