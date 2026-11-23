// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI MagneticButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MagneticButton } from './magnetic-button';

const meta: Meta<typeof MagneticButton> = {
  title: 'Aceternity/MagneticButton',
  component: MagneticButton,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof MagneticButton>;

export const Default: Story = {
  render: () => (
    <MagneticButton>
      <button type='button' className='rounded-full bg-primary px-6 py-3 text-primary-foreground'>Magnetic</button>
    </MagneticButton>
  ),
};
