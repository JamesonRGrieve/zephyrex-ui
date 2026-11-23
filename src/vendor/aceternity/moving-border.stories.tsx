// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI MovingBorder (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './moving-border';

const meta: Meta<typeof Button> = {
  title: 'Aceternity/MovingBorder',
  component: Button,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: () => (
    <Button borderRadius='1.75rem' className='bg-background text-foreground'>Borders are cool</Button>
  ),
};
