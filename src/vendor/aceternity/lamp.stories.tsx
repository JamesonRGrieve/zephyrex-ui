// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Lamp (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LampContainer } from './lamp';

const meta: Meta<typeof LampContainer> = {
  title: 'Aceternity/Lamp',
  component: LampContainer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  
};
export default meta;
type Story = StoryObj<typeof LampContainer>;

export const Default: Story = {
  render: () => (
    <LampContainer>
      <h2 className='text-4xl font-medium text-white'>Build lamps the right way</h2>
    </LampContainer>
  ),
};
