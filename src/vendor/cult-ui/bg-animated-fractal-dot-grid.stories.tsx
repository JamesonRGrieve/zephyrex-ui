// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FractalDotGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FractalDotGrid } from './bg-animated-fractal-dot-grid';

const meta: Meta<typeof FractalDotGrid> = {
  title: 'Cult UI/FractalDotGrid',
  component: FractalDotGrid,
  tags: ['autodocs'],
  argTypes: { initialPerformance: { control: 'radio', options: ['low', 'medium', 'high'] } },
  decorators: [
    (Story) => (
      <div className='relative h-[420px] w-full overflow-hidden rounded-xl'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof FractalDotGrid>;

export const Default: Story = {};
export const Dense: Story = { args: { dotSpacing: 12, dotSize: 3, waveIntensity: 50, dotColor: 'rgba(236, 72, 153, 1)', glowColor: 'rgba(236, 72, 153, 1)' } };
export const Plain: Story = { args: { enableNoise: false, enableMouseGlow: false } };
