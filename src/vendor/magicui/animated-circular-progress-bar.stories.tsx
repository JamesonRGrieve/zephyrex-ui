// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedCircularProgressBar (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedCircularProgressBar } from './animated-circular-progress-bar';

const meta: Meta<typeof AnimatedCircularProgressBar> = {
  title: 'Magic UI/AnimatedCircularProgressBar',
  component: AnimatedCircularProgressBar,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    min: { control: { type: 'number' } },
    max: { control: { type: 'number' } },
    gaugePrimaryColor: { control: 'color' },
    gaugeSecondaryColor: { control: 'color' },
  },
  args: {
    value: 66,
    min: 0,
    max: 100,
    gaugePrimaryColor: 'rgb(109 40 217)',
    gaugeSecondaryColor: 'rgba(109 40 217 / 0.15)',
  },
};
export default meta;

type Story = StoryObj<typeof AnimatedCircularProgressBar>;

export const TwoThirds: Story = {
  render: (args) => <AnimatedCircularProgressBar {...args} className='text-primary' />,
};

export const Full: Story = {
  args: { value: 100 },
  render: TwoThirds.render,
};

export const Empty: Story = {
  args: { value: 0 },
  render: TwoThirds.render,
};
