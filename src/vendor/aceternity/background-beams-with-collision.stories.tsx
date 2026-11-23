// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundBeamsWithCollision (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundBeamsWithCollision } from './background-beams-with-collision';

const meta: Meta<typeof BackgroundBeamsWithCollision> = {
  title: 'Aceternity/BackgroundBeamsWithCollision',
  component: BackgroundBeamsWithCollision,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof BackgroundBeamsWithCollision>;

export const Default: Story = {
  render: () => (
    <BackgroundBeamsWithCollision className='h-80'>
      <h2 className='text-3xl font-bold'>Beams collide at the floor</h2>
    </BackgroundBeamsWithCollision>
  ),
};
