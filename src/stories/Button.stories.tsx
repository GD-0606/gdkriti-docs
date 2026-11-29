import { Button } from '@gdkriti/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

/**
 * Storybook builds the props table from component *source*. This site installs
 * `@gdkriti/ui` from npm (compiled JS + .d.ts), so we describe the props here by hand.
 * Keep these in sync with the JSDoc on `ButtonProps` when the package changes.
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A styled button built on the headless `useButton` hook from `@gdkriti/ui/core`. ' +
          'All native `<button>` props are supported too.',
      },
    },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    type: 'button',
    onClick: fn(),
  },
  argTypes: {
    variant: {
      description: 'Visual style.',
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'danger'],
      table: {
        type: { summary: "'primary' | 'secondary' | 'ghost' | 'danger'" },
        defaultValue: { summary: "'primary'" },
      },
    },
    size: {
      description: 'Height, padding and font size.',
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: "'md'" },
      },
    },
    loading: {
      description: 'Shows a spinner and ignores clicks, but stays focusable and announces "busy".',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    disabled: {
      description: 'Native `disabled`. Removes the button from the tab order.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    type: {
      description:
        'Native button type. Defaults to `"button"` so it never submits a form by accident.',
      control: 'inline-radio',
      options: ['button', 'submit', 'reset'],
      table: {
        type: { summary: "'button' | 'submit' | 'reset'" },
        defaultValue: { summary: "'button'" },
      },
    },
    children: {
      description: 'Button label.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
    onClick: {
      description: 'Called on click. Not called while `loading` or `disabled`.',
      table: { type: { summary: '(event: MouseEvent<HTMLButtonElement>) => void' } },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: 'Delete' },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  args: { loading: true, children: 'Saving…' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
