// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TwistingRibbon (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TwistingRibbon } from './twisting-ribbon';

const meta: Meta<typeof TwistingRibbon> = {
  title: 'Vengeance UI/TwistingRibbon',
  component: TwistingRibbon,
  tags: ['autodocs'],
  argTypes: {
    segments: { control: { type: 'range', min: 40, max: 800, step: 20 } },
    waveSpeed: { control: { type: 'range', min: 0.002, max: 0.06, step: 0.002 } },
    waveAmplitude: { control: { type: 'range', min: 0.2, max: 2, step: 0.1 } },
    twistCycles: { control: { type: 'range', min: 1, max: 12, step: 1 } },
  },
  args: { segments: 400, waveSpeed: 0.018, waveAmplitude: 1, twistCycles: 6 },
  decorators: [(Story) => <div className='h-[420px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof TwistingRibbon>;

export const Default: Story = {};

export const Brand: Story = {
  args: {
    twistCycles: 4,
    lightColors: { face: '#7c3aed', foldA: '#f59e0b', foldB: '#06b6d4', foldC: '#ec4899' },
    darkColors: { face: '#a78bfa', foldA: '#fbbf24', foldB: '#22d3ee', foldC: '#f472b6' },
  },
};
