// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI ShadowCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import {
  ShadowCard,
  ShadowCardBackdrop,
  ShadowCardBevel,
  ShadowCardFooter,
  ShadowCardGlow,
  ShadowCardPixelGradient,
  ShadowCardVerticalText,
} from './shadow-card';

const meta: Meta<typeof ShadowCard> = {
  title: 'Cult UI/ShadowCard',
  component: ShadowCard,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof ShadowCard>;

export const Default: Story = {
  render: () => (
    <ShadowCard className='h-80 w-64'>
      <ShadowCardBackdrop className='inset-0'>
        <ShadowCardPixelGradient />
      </ShadowCardBackdrop>
      <ShadowCardGlow className='inset-x-8 top-8 h-24 rounded-full bg-white/40 blur-2xl' />
      <ShadowCardVerticalText className='top-6 right-6 text-xs tracking-widest'>EDITION 01</ShadowCardVerticalText>
      <ShadowCardFooter>
        <span className='text-2xl font-semibold'>Sunset</span>
      </ShadowCardFooter>
      <ShadowCardBevel />
    </ShadowCard>
  ),
};

export const AsLink: Story = {
  render: () => (
    <ShadowCard asChild className='block h-40 w-64 bg-amber-200 p-4'>
      <a href='#card'>
        Linked card
        <ShadowCardBevel barClassName='bg-amber-900' />
      </a>
    </ShadowCard>
  ),
};
