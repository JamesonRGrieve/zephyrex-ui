// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AnimatedButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import AnimatedButton from './animated-button';

const meta: Meta<typeof AnimatedButton> = {
  title: 'Vengeance UI/AnimatedButton',
  component: AnimatedButton,
  tags: ['autodocs'],
  argTypes: { disabled: { control: 'boolean' } },
  args: { children: 'Browse Components', disabled: false, onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof AnimatedButton>;

export const Default: Story = {};

export const Disabled: Story = { args: { disabled: true } };

export const Wide: Story = { args: { children: 'Get started for free', className: 'w-72' } };

export const Click: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Browse Components' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
