// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Backlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Backlight } from './backlight';

const meta: Meta<typeof Backlight> = {
  title: 'Magic UI/Backlight',
  component: Backlight,
  tags: ['autodocs'],
  argTypes: {
    blur: { control: { type: 'range', min: 0, max: 60, step: 1 } },
  },
  args: { blur: 20 },
};
export default meta;

type Story = StoryObj<typeof Backlight>;

export const Default: Story = {
  render: (args) => (
    <Backlight {...args} className='inline-block'>
      <span className='text-6xl font-black text-primary'>zephyrex</span>
    </Backlight>
  ),
};

export const Subtle: Story = {
  args: { blur: 6 },
  render: Default.render,
};
