// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI AuroraBackground (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AuroraBackground } from './aurora-background';

const meta: Meta<typeof AuroraBackground> = {
  title: 'Aceternity/AuroraBackground',
  component: AuroraBackground,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof AuroraBackground>;

export const Default: Story = {
  render: () => (
    <AuroraBackground className='h-80'>
      <h2 className='relative z-10 text-3xl font-bold'>Background lights are cool</h2>
    </AuroraBackground>
  ),
};
