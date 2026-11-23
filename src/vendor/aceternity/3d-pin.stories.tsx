// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ThreeDPin (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PinContainer } from './3d-pin';

const meta: Meta<typeof PinContainer> = {
  title: 'Aceternity/ThreeDPin',
  component: PinContainer,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof PinContainer>;

export const Default: Story = {
  render: () => (
    <PinContainer title='zephyrex.ca' href='https://zephyrex.ca'>
      <div className='h-48 w-64 p-4 text-sm'>Hover to lift the pin.</div>
    </PinContainer>
  ),
};
