import type { Meta, StoryObj } from '@storybook/sveltekit';
import Typography from './Typography.svelte';

const meta = {
  title: 'Atoms/Typography',
  component: Typography,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A typography component for consistent text styling across the application.'
      }
    }
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'caption', 'overline', 'subtitle1', 'subtitle2'],
      description: 'Typography variant'
    },
    element: {
      control: { type: 'text' },
      description: 'HTML element to render'
    },
    weight: {
      control: { type: 'select' },
      options: ['normal', 'medium', 'semibold', 'bold'],
      description: 'Font weight'
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'gray', 'inherit'],
      description: 'Text color'
    },
    align: {
      control: { type: 'select' },
      options: ['left', 'center', 'right', 'justify'],
      description: 'Text alignment'
    },
    truncate: {
      control: { type: 'boolean' },
      description: 'Whether to truncate text with ellipsis'
    }
  },
  tags: ['autodocs']
} satisfies Meta<Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Headings: Story = {
  args: {
    variant: 'h1',
    children: () => 'Heading 1'
  }
};

export const H1: Story = {
  args: {
    variant: 'h1',
    children: () => 'This is a Heading 1'
  }
};

export const H2: Story = {
  args: {
    variant: 'h2',
    children: () => 'This is a Heading 2'
  }
};

export const H3: Story = {
  args: {
    variant: 'h3',
    children: () => 'This is a Heading 3'
  }
};

export const H4: Story = {
  args: {
    variant: 'h4',
    children: () => 'This is a Heading 4'
  }
};

export const Body1: Story = {
  args: {
    variant: 'body1',
    children: () => 'This is body text (body1). Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  }
};

export const Body2: Story = {
  args: {
    variant: 'body2',
    children: () => 'This is smaller body text (body2). Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  }
};

export const Subtitle1: Story = {
  args: {
    variant: 'subtitle1',
    children: () => 'This is a subtitle (subtitle1)'
  }
};

export const Caption: Story = {
  args: {
    variant: 'caption',
    children: () => 'This is caption text'
  }
};

export const Overline: Story = {
  args: {
    variant: 'overline',
    children: () => 'This is overline text'
  }
};

export const PrimaryColor: Story = {
  args: {
    variant: 'body1',
    color: 'primary',
    children: () => 'This text uses primary color'
  }
};

export const ErrorColor: Story = {
  args: {
    variant: 'body1',
    color: 'error',
    children: () => 'This text uses error color'
  }
};

export const BoldWeight: Story = {
  args: {
    variant: 'body1',
    weight: 'bold',
    children: () => 'This text is bold'
  }
};

export const CenterAlign: Story = {
  args: {
    variant: 'body1',
    align: 'center',
    children: () => 'This text is center aligned'
  }
};

export const Truncated: Story = {
  args: {
    variant: 'body1',
    truncate: true,
    children: () => 'This is a very long text that will be truncated with ellipsis when it exceeds the container width'
  },
  parameters: {
    layout: 'centered'
  }
};

export const CustomElement: Story = {
  args: {
    variant: 'body1',
    element: 'span',
    children: () => 'This body text renders as a span element'
  }
};
