// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI PointerHighlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PointerHighlight } from './pointer-highlight';

const meta: Meta<typeof PointerHighlight> = {
  title: 'Aceternity/PointerHighlight',
  component: PointerHighlight,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof PointerHighlight>;

export const Default: Story = {
  render: () => (
    <h2 className='text-3xl font-bold'>
      The best way to grow is to <PointerHighlight>collaborate</PointerHighlight>
    </h2>
  ),
};
