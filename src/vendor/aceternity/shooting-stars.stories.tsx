// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Shooting Stars (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ShootingStars } from './shooting-stars';

const meta: Meta<typeof ShootingStars> = {
  title: 'Aceternity/ShootingStars',
  component: ShootingStars,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[400px] w-full bg-neutral-900'>
      <ShootingStars {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof ShootingStars>;

export const Default: Story = {};
export const Fast: Story = { args: { minSpeed: 20, maxSpeed: 40, minDelay: 400, maxDelay: 900, starColor: '#2EB9DF', trailColor: '#9E00FF' } };
