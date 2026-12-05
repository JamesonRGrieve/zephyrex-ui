// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GradientAnimation (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GradientAnimation } from './bg-animated-gradient';

const GRADIENTS = [
  { centerX: 20, centerY: 30, stops: [{ color: '#f472b6', position: 0 }, { color: '#1e1b4b', position: 70 }] },
  { centerX: 80, centerY: 60, stops: [{ color: '#38bdf8', position: 0 }, { color: '#0f172a', position: 70 }] },
  { centerX: 50, centerY: 90, stops: [{ color: '#a3e635', position: 0 }, { color: '#052e16', position: 70 }] },
];

const meta: Meta<typeof GradientAnimation> = {
  title: 'Cult UI/GradientAnimation',
  component: GradientAnimation,
  tags: ['autodocs'],
  args: { gradients: GRADIENTS, animationDuration: 6 },
  decorators: [
    (Story) => (
      <div className='relative h-64 w-96 overflow-hidden rounded-xl'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof GradientAnimation>;

export const Default: Story = {};
export const Fast: Story = { args: { animationDuration: 1.5, className: 'opacity-80' } };
