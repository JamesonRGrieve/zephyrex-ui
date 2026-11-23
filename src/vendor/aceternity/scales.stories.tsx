// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Scales (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Scales, ScalesContainer } from './scales';

const meta: Meta<typeof Scales> = {
  title: 'Aceternity/Scales',
  component: Scales,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof Scales>;

export const Default: Story = {
  render: () => (
    <ScalesContainer orientation='diagonal' size={10} className='h-64 w-96 rounded-lg border'>
      <div className='flex size-full items-center justify-center text-xl font-semibold'>Scales</div>
    </ScalesContainer>
  ),
};
