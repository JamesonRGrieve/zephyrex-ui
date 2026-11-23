// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI BlurFade (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BlurFade } from './blur-fade';

const meta: Meta<typeof BlurFade> = {
  title: 'Magic UI/BlurFade',
  component: BlurFade,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 0.1, max: 2, step: 0.1 } },
    delay: { control: { type: 'range', min: 0, max: 2, step: 0.05 } },
    offset: { control: { type: 'range', min: 0, max: 40, step: 1 } },
    direction: { control: 'radio', options: ['up', 'down', 'left', 'right'] },
    inView: { control: 'boolean' },
    blur: { control: 'text' },
  },
  args: { duration: 0.4, delay: 0, offset: 6, direction: 'down', inView: false, blur: '6px' },
};
export default meta;

type Story = StoryObj<typeof BlurFade>;

export const Default: Story = {
  render: (args) => (
    <BlurFade {...args}>
      <h2 className='text-3xl font-bold text-foreground'>Fades into view</h2>
    </BlurFade>
  ),
};

export const FromLeft: Story = {
  args: { direction: 'left', offset: 24 },
  render: Default.render,
};

export const Delayed: Story = {
  args: { delay: 0.5, blur: '12px' },
  render: Default.render,
};
