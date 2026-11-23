// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ShimmerButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ShimmerButton } from './shimmer-button';

const meta: Meta<typeof ShimmerButton> = {
  title: 'Magic UI/ShimmerButton',
  component: ShimmerButton,
  tags: ['autodocs'],
  argTypes: {
    shimmerColor: { control: 'color' },
    background: { control: 'color' },
    shimmerSize: { control: 'text' },
    shimmerDuration: { control: 'text' },
    borderRadius: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Shimmer button',
    shimmerColor: '#ffffff',
    background: 'rgba(0, 0, 0, 1)',
    shimmerSize: '0.05em',
    shimmerDuration: '3s',
    borderRadius: '100px',
    disabled: false,
    onClick: fn(),
  },
};
export default meta;

type Story = StoryObj<typeof ShimmerButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Shimmer button' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Brand: Story = { args: { background: '#4c1d95', shimmerColor: '#e9d5ff' } };

export const Square: Story = { args: { borderRadius: '8px' } };

export const Disabled: Story = { args: { disabled: true } };
