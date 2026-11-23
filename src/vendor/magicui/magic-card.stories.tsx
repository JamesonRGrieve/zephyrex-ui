// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI MagicCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MagicCard } from './magic-card';

const meta: Meta<typeof MagicCard> = {
  title: 'Magic UI/MagicCard',
  component: MagicCard,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'radio', options: ['gradient', 'orb'] },
    gradientSize: { control: { type: 'range', min: 50, max: 500, step: 10 } },
    gradientFrom: { control: 'color' },
    gradientTo: { control: 'color' },
  },
  args: { gradientSize: 200, gradientFrom: '#9E7AFF', gradientTo: '#FE8BBB' },
  render: (args) => (
    <MagicCard {...args} className='w-80 rounded-xl'>
      <div className='p-6'>
        <h3 className='text-lg font-semibold text-foreground'>Magic card</h3>
        <p className='text-sm text-muted-foreground'>Move the pointer over the card.</p>
      </div>
    </MagicCard>
  ),
};
export default meta;

type Story = StoryObj<typeof MagicCard>;

export const Gradient: Story = { args: { mode: 'gradient' } };

export const Orb: Story = { args: { mode: 'orb' } };

export const WideSpotlight: Story = { args: { gradientSize: 400 } };
