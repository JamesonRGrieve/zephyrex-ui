// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AuroraText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AuroraText } from './aurora-text';

const meta: Meta<typeof AuroraText> = {
  title: 'Magic UI/AuroraText',
  component: AuroraText,
  tags: ['autodocs'],
  argTypes: {
    speed: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
    colors: { control: 'object' },
    children: { control: 'text' },
  },
  args: {
    speed: 1,
    colors: ['#FF0080', '#7928CA', '#0070F3', '#38bdf8'],
    children: 'Aurora',
  },
};
export default meta;

type Story = StoryObj<typeof AuroraText>;

export const Default: Story = {
  render: (args) => <AuroraText {...args} className='text-6xl font-black' />,
};

export const BrandPalette: Story = {
  args: { colors: ['#6d28d9', '#22d3ee', '#a78bfa'], children: 'zephyrex' },
  render: Default.render,
};

export const Fast: Story = {
  args: { speed: 3, children: 'Faster' },
  render: Default.render,
};
