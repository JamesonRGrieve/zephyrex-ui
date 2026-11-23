// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI CardSpotlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CardSpotlight } from './card-spotlight';

const meta: Meta<typeof CardSpotlight> = {
  title: 'Aceternity/CardSpotlight',
  component: CardSpotlight,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof CardSpotlight>;

export const Default: Story = {
  render: () => (
    <CardSpotlight className='h-64 w-80'>
      <p className='relative z-20 text-xl font-bold text-white'>Authentication steps</p>
    </CardSpotlight>
  ),
};
