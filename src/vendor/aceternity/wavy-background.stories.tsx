// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI WavyBackground (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { WavyBackground } from './wavy-background';

const meta: Meta<typeof WavyBackground> = {
  title: 'Aceternity/WavyBackground',
  component: WavyBackground,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  
};
export default meta;
type Story = StoryObj<typeof WavyBackground>;

export const Default: Story = {
  render: () => (
    <WavyBackground className='mx-auto max-w-4xl'>
      <p className='text-center text-3xl font-bold text-white'>Hero waves are cool</p>
    </WavyBackground>
  ),
};
