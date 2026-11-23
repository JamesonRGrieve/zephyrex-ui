// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI StickyBanner (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { StickyBanner } from './sticky-banner';

const meta: Meta<typeof StickyBanner> = {
  title: 'Aceternity/StickyBanner',
  component: StickyBanner,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof StickyBanner>;

export const Default: Story = {
  render: () => (
    <StickyBanner className='bg-gradient-to-b from-blue-500 to-blue-600'>
      <p className='text-white'>Announcing \$10M seed funding.</p>
    </StickyBanner>
  ),
};
