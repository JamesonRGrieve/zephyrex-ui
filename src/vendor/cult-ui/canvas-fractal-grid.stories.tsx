// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CanvasFractalGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CanvasFractalGrid } from './canvas-fractal-grid';

const meta: Meta<typeof CanvasFractalGrid> = {
  title: 'Cult UI/CanvasFractalGrid',
  component: CanvasFractalGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className='relative h-[480px] w-full'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof CanvasFractalGrid>;

export const Dots: Story = {};
export const WithGradient: Story = { args: { enableGradient: true, gradientAnimationDuration: 10 } };
export const Violet: Story = { args: { dotColor: 'rgba(124, 58, 237, 1)', glowColor: 'rgba(167, 139, 250, 1)', dotSpacing: 16, waveIntensity: 45 } };
export const Plain: Story = { args: { enableNoise: false, enableMouseGlow: false, initialPerformance: 'low' } };
