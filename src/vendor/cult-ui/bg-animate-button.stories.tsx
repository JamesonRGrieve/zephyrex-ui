// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI BgAnimateButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BgAnimateButton } from './bg-animate-button';

const meta: Meta<typeof BgAnimateButton> = {
  title: 'Cult UI/BgAnimateButton',
  component: BgAnimateButton,
  tags: ['autodocs'],
  argTypes: {
    gradient: { control: 'select', options: ['sunrise', 'ocean', 'candy', 'forest', 'sunset', 'nebula', 'default'] },
    animation: { control: 'select', options: ['spin', 'pulse', 'spin-slow', 'spin-fast'] },
    rounded: { control: 'select', options: ['full', 'xl', '2xl', '3xl', 'sm', 'xs', 'base'] },
    size: { control: 'radio', options: ['sm', 'default', 'lg'] },
    shadow: { control: 'select', options: ['flat', 'soft', 'base', 'deep', 'deeper'] },
  },
  args: { gradient: 'forest', animation: 'spin', rounded: 'full', size: 'default', shadow: 'soft' },
};
export default meta;

type Story = StoryObj<typeof BgAnimateButton>;

export const Forest: Story = {
  render: (args) => <BgAnimateButton {...args}>Animate</BgAnimateButton>,
};

export const Nebula: Story = {
  args: { gradient: 'nebula', animation: 'spin-slow' },
  render: Forest.render,
};
