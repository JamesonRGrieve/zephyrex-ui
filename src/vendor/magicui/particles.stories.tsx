// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Particles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Particles } from './particles';

const meta: Meta<typeof Particles> = {
  title: 'Magic UI/Particles',
  component: Particles,
  tags: ['autodocs'],
  argTypes: {
    quantity: { control: { type: 'range', min: 10, max: 500, step: 10 } },
    staticity: { control: { type: 'range', min: 1, max: 100, step: 1 } },
    ease: { control: { type: 'range', min: 1, max: 100, step: 1 } },
    size: { control: { type: 'range', min: 0.1, max: 3, step: 0.1 } },
    color: { control: 'color' },
    vx: { control: { type: 'range', min: -2, max: 2, step: 0.1 } },
    vy: { control: { type: 'range', min: -2, max: 2, step: 0.1 } },
  },
  args: { quantity: 100, staticity: 50, ease: 50, size: 0.4, color: '#7c3aed', vx: 0, vy: 0, className: 'absolute inset-0' },
  decorators: [
    (Story) => (
      <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background'>
        <span className='z-10 text-4xl font-bold text-foreground'>Particles</span>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Particles>;

export const Default: Story = {};

export const Drifting: Story = { args: { vx: 0.5, vy: -0.3, quantity: 200 } };

export const Large: Story = { args: { size: 1.5, quantity: 40 } };
