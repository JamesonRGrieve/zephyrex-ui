// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI SvgMaskEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MaskContainer } from './svg-mask-effect';

const meta: Meta<typeof MaskContainer> = {
  title: 'Aceternity/SvgMaskEffect',
  component: MaskContainer,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof MaskContainer>;

export const Default: Story = {
  render: () => (
    <MaskContainer revealText={<p className='text-center text-3xl font-bold'>Hover to reveal what is underneath.</p>} className='h-80 rounded-md border'>
      The first rule of MRR club is you do not talk about MRR club.
    </MaskContainer>
  ),
};
