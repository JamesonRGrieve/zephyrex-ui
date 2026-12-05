// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ShiftCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ShiftCard } from './shift-card';

const meta: Meta<typeof ShiftCard> = {
  title: 'Cult UI/ShiftCard',
  component: ShiftCard,
  tags: ['autodocs'],
  args: {
    topContent: <h3 className='text-foreground font-semibold'>Weekend shift</h3>,
    topAnimateContent: <p className='text-muted-foreground text-xs'>Hover details</p>,
    middleContent: <p className='text-muted-foreground'>Hover to reveal the roster</p>,
    bottomContent: (
      <div className='bg-muted rounded-lg p-4'>
        <p>Sat 09:00 – 17:00</p>
        <p>Sun 10:00 – 16:00</p>
      </div>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof ShiftCard>;

export const Default: Story = {};
export const Wide: Story = { args: { className: 'w-[360px]' } };
