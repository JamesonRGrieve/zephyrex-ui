// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI GlareCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlareCard } from './glare-card';

const meta: Meta<typeof GlareCard> = {
  title: 'Aceternity/GlareCard',
  component: GlareCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof GlareCard>;

export const Default: Story = {
  render: () => (
    <GlareCard className='flex flex-col items-center justify-center'>
      <p className='text-xl font-bold text-white'>Glare card</p>
    </GlareCard>
  ),
};
