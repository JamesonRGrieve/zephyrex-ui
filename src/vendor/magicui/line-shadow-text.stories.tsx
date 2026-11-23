// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI LineShadowText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LineShadowText } from './line-shadow-text';

const meta: Meta<typeof LineShadowText> = {
  title: 'Magic UI/LineShadowText',
  component: LineShadowText,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    shadowColor: { control: 'color' },
    as: { control: 'select', options: ['span', 'h1', 'h2', 'h3', 'p', 'div'] },
  },
  args: { children: 'Shadow', shadowColor: 'black' },
};
export default meta;

type Story = StoryObj<typeof LineShadowText>;

export const Default: Story = {
  render: (args) => (
    <h1 className='text-6xl font-bold text-foreground'>
      Line <LineShadowText {...args} />
    </h1>
  ),
};

export const PurpleShadow: Story = {
  args: { shadowColor: '#6d28d9', children: 'zephyrex' },
  render: Default.render,
};
