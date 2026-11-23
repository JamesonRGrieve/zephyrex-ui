// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy Letter3DSwap (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Letter3DSwap from './letter-3d-swap';

const meta: Meta<typeof Letter3DSwap> = {
  title: 'Fancy/Letter3DSwap',
  component: Letter3DSwap,
  tags: ['autodocs'],
  argTypes: {
    rotateDirection: { control: 'radio', options: ['top', 'right', 'bottom', 'left'] },
    staggerFrom: { control: 'radio', options: ['first', 'last', 'center', 'random'] },
  },
  args: { children: 'Hover to flip', rotateDirection: 'top', staggerFrom: 'first', staggerDuration: 0.03, mainClassName: 'text-3xl font-semibold', secondFaceClassName: 'text-primary' },
};
export default meta;
type Story = StoryObj<typeof Letter3DSwap>;

export const Top: Story = {};
export const Right: Story = { args: { rotateDirection: 'right', staggerFrom: 'center' } };
