// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Sonner Toaster (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { toast } from 'sonner';
import { Button } from './button';
import { Toaster } from './sonner';

const meta: Meta<typeof Toaster> = { title: 'shadcn/Sonner', component: Toaster, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Toaster>;

export const Default: Story = {
  render: () => (
    <>
      <Toaster />
      <Button variant='outline' onClick={() => toast('Event has been created', { description: 'Sunday at 9:00' })}>
        Show toast
      </Button>
    </>
  ),
};
