// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CandyButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CandyButton } from './candy-button';

const meta: Meta<typeof CandyButton> = {
  title: 'Vengeance UI/CandyButton',
  component: CandyButton,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Candy Button', disabled: false },
};
export default meta;

type Story = StoryObj<typeof CandyButton>;

export const Default: Story = {};

export const CustomLabel: Story = {
  args: { children: 'Get started' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
