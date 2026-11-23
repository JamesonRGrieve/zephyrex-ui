// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI CometCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CometCard } from './comet-card';

const meta: Meta<typeof CometCard> = {
  title: 'Aceternity/CometCard',
  component: CometCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof CometCard>;

export const Default: Story = {
  render: () => (
    <CometCard>
      <div className='h-64 w-56 rounded-2xl bg-card p-4 text-card-foreground'>Comet card</div>
    </CometCard>
  ),
};
