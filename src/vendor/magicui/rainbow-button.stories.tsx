// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI RainbowButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { RainbowButton } from './rainbow-button';

const meta: Meta<typeof RainbowButton> = {
  title: 'Magic UI/RainbowButton',
  component: RainbowButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['default', 'outline'] },
    size: { control: 'radio', options: ['default', 'sm', 'lg', 'icon'] },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Get started', variant: 'default', size: 'default', disabled: false, onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof RainbowButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Get started' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Outline: Story = { args: { variant: 'outline' } };

export const Large: Story = { args: { size: 'lg' } };

export const Disabled: Story = { args: { disabled: true } };
