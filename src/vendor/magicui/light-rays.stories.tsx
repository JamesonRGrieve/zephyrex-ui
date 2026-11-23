// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI LightRays (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LightRays } from './light-rays';

const meta: Meta<typeof LightRays> = {
  title: 'Magic UI/LightRays',
  component: LightRays,
  tags: ['autodocs'],
  argTypes: {
    count: { control: { type: 'range', min: 0, max: 20, step: 1 } },
    color: { control: 'color' },
    blur: { control: { type: 'range', min: 0, max: 100, step: 2 } },
    speed: { control: { type: 'range', min: 1, max: 40, step: 1 } },
    length: { control: 'text' },
  },
  args: { count: 7, color: 'rgba(160, 210, 255, 0.2)', blur: 36, speed: 14, length: '70vh' },
};
export default meta;

type Story = StoryObj<typeof LightRays>;

export const Default: Story = {
  render: (args) => (
    <div className='relative h-96 w-full overflow-hidden rounded-xl bg-slate-950'>
      <LightRays {...args} />
    </div>
  ),
};

export const Warm: Story = {
  args: { color: 'rgba(255, 200, 120, 0.25)', count: 10 },
  render: Default.render,
};
