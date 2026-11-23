// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundLines (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundLines } from './background-lines';

const meta: Meta<typeof BackgroundLines> = {
  title: 'Aceternity/BackgroundLines',
  component: BackgroundLines,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof BackgroundLines>;

export const Default: Story = {
  render: () => (
    <BackgroundLines className='flex h-80 w-full items-center justify-center'>
      <h2 className='relative z-20 text-3xl font-bold'>Lines in the background</h2>
    </BackgroundLines>
  ),
};
