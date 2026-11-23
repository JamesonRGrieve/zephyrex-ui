// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI WobbleCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { WobbleCard } from './wobble-card';

const meta: Meta<typeof WobbleCard> = {
  title: 'Aceternity/WobbleCard',
  component: WobbleCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof WobbleCard>;

export const Default: Story = {
  render: () => (
    <WobbleCard containerClassName='h-64 w-96 bg-pink-800'>
      <h2 className='text-xl font-semibold text-white'>Gippity AI powers the entire universe</h2>
    </WobbleCard>
  ),
};
