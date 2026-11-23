// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI PulsatingButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PulsatingButton } from './pulsating-button';

const meta: Meta<typeof PulsatingButton> = {
  title: 'Magic UI/PulsatingButton',
  component: PulsatingButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['pulse', 'ripple'] },
    pulseColor: { control: 'color' },
    duration: { control: 'text' },
    distance: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Join now', variant: 'pulse', duration: '1.5s', distance: '8px', disabled: false, onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof PulsatingButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Join now' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Ripple: Story = { args: { variant: 'ripple' } };

export const CustomColor: Story = { args: { pulseColor: '#a855f7', distance: '14px' } };

export const Disabled: Story = { args: { disabled: true } };
