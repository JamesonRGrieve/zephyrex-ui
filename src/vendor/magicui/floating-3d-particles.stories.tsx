// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Floating3DParticles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Floating3DParticles } from './floating-3d-particles';

const meta: Meta<typeof Floating3DParticles> = {
  title: 'Magic UI/Floating3DParticles',
  component: Floating3DParticles,
  tags: ['autodocs'],
  argTypes: {
    quantity: { control: { type: 'range', min: 0, max: 1000, step: 10 } },
    color: { control: 'color' },
    size: { control: { type: 'range', min: 1, max: 15, step: 0.5 } },
    opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    drift: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    depth: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
  args: { quantity: 400, color: '#8B5CF6', size: 5, opacity: 0.3, drift: 0.8, depth: 0.5 },
  decorators: [
    (Story) => (
      <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-lg border bg-background'>
        <span className='z-10 text-5xl font-bold text-foreground'>Particles</span>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Floating3DParticles>;

export const Default: Story = {};

export const Falling: Story = { args: { drift: -0.6, color: '#38bdf8', depth: 0.9 } };

export const Flat: Story = { args: { depth: 0, quantity: 200 } };
