// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Text3DFlip (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Text3DFlip from './text-3d-flip';

const meta: Meta<typeof Text3DFlip> = {
  title: 'Magic UI/Text3DFlip',
  component: Text3DFlip,
  tags: ['autodocs'],
  argTypes: {
    rotateDirection: { control: 'radio', options: ['top', 'right', 'bottom', 'left'] },
    staggerFrom: { control: 'select', options: ['first', 'last', 'center', 'random'] },
    staggerDuration: { control: { type: 'range', min: 0, max: 0.3, step: 0.01 } },
    as: { control: 'select', options: ['p', 'h1', 'h2', 'span'] },
  },
  args: {
    children: 'Hover to flip',
    rotateDirection: 'right',
    staggerFrom: 'first',
    staggerDuration: 0.05,
    className: 'text-4xl font-bold',
    textClassName: 'text-foreground',
    flipTextClassName: 'text-primary',
  },
};
export default meta;

type Story = StoryObj<typeof Text3DFlip>;

export const Default: Story = {};

export const FromCenterUp: Story = { args: { rotateDirection: 'top', staggerFrom: 'center' } };

export const Heading: Story = { args: { as: 'h2', children: 'Zephyrex UI', rotateDirection: 'bottom' } };
