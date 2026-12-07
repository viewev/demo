import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './wc-button';

interface WcButtonArgs {
  variant: 'primary' | 'secondary';
  label: string;
  disabled?: boolean;
}

const meta = {
  title: 'Components/WcButton',
  component: 'wc-button',
  render: ({ variant, label, disabled }) =>
    html`<wc-button variant=${variant} ?disabled=${disabled}>${label}</wc-button>`,
} satisfies Meta<WcButtonArgs>;

export default meta;

type Story = StoryObj<WcButtonArgs>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary web component button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary web component button',
  },
};
