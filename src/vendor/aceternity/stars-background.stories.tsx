// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Stars Background (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { StarsBackground } from './stars-background';

const meta: Meta<typeof StarsBackground> = {
  title: 'Aceternity/StarsBackground',
  component: StarsBackground,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[400px] w-full bg-neutral-900'>
      <StarsBackground {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof StarsBackground>;

export const Default: Story = {};
export const DenseTwinkle: Story = { args: { starDensity: 0.0005, allStarsTwinkle: true, minTwinkleSpeed: 0.3, maxTwinkleSpeed: 0.6 } };
