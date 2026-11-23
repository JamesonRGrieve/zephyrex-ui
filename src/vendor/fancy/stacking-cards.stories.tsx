// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy StackingCards (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import StackingCards, { StackingCardItem } from './stacking-cards';

const CARDS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'];

const meta: Meta<typeof StackingCards> = {
  title: 'Fancy/StackingCards',
  component: StackingCards,
  tags: ['autodocs'],
  argTypes: { scaleMultiplier: { control: { type: 'range', min: 0, max: 0.2, step: 0.01 } } },
  args: { totalCards: CARDS.length, scaleMultiplier: 0.03 },
  render: (args) => (
    <div className='h-96 overflow-auto rounded-lg border'>
      <StackingCards {...args}>
        {CARDS.map((c, i) => (
          <StackingCardItem key={c} index={i} className='h-80'>
            <div className='mx-auto h-64 w-72 rounded-2xl' style={{ background: c }} />
          </StackingCardItem>
        ))}
      </StackingCards>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof StackingCards>;

export const Default: Story = {};
