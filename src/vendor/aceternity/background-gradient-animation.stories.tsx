// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundGradientAnimation (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundGradientAnimation } from './background-gradient-animation';

const meta: Meta<typeof BackgroundGradientAnimation> = {
  title: 'Aceternity/BackgroundGradientAnimation',
  component: BackgroundGradientAnimation,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof BackgroundGradientAnimation>;

export const Default: Story = {
  render: () => (
    <BackgroundGradientAnimation>
      <div className='absolute inset-0 z-50 flex items-center justify-center text-3xl font-bold text-white'>Gradients X Animations</div>
    </BackgroundGradientAnimation>
  ),
};
