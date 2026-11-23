// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI NeonGradientCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { NeonGradientCard } from './neon-gradient-card';

const meta: Meta<typeof NeonGradientCard> = {
  title: 'Magic UI/NeonGradientCard',
  component: NeonGradientCard,
  tags: ['autodocs'],
  argTypes: {
    borderSize: { control: { type: 'range', min: 0, max: 12, step: 1 } },
    borderRadius: { control: { type: 'range', min: 0, max: 40, step: 2 } },
    neonColors: { control: 'object' },
  },
  args: { borderSize: 2, borderRadius: 20, neonColors: { firstColor: '#ff00aa', secondColor: '#00FFF1' } },
  render: (args) => (
    <NeonGradientCard {...args} className='max-w-sm'>
      <h3 className='text-xl font-semibold'>Neon gradient card</h3>
      <p className='text-sm text-muted-foreground'>A glowing, animated border.</p>
    </NeonGradientCard>
  ),
};
export default meta;

type Story = StoryObj<typeof NeonGradientCard>;

export const Default: Story = {};

export const Brand: Story = { args: { neonColors: { firstColor: '#7c3aed', secondColor: '#f59e0b' }, borderSize: 4 } };

export const Square: Story = { args: { borderRadius: 4 } };
