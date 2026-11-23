// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI RippleButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { RippleButton } from './ripple-button';

const meta: Meta<typeof RippleButton> = {
  title: 'Magic UI/RippleButton',
  component: RippleButton,
  tags: ['autodocs'],
  argTypes: {
    rippleColor: { control: 'color' },
    duration: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Click me', rippleColor: '#7c3aed', duration: '600ms', disabled: false, onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof RippleButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Click me' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const SlowRipple: Story = { args: { duration: '1500ms' } };

export const Disabled: Story = { args: { disabled: true } };
