// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Toaster (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { toast } from './hooks/use-toast';
import { Toaster } from './toaster';

const meta: Meta<typeof Toaster> = { title: 'shadcn/Toaster', component: Toaster, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Toaster>;

export const Default: Story = {
  render: () => (
    <>
      <Toaster />
      <Button variant='outline' onClick={() => toast({ title: 'Scheduled', description: 'Friday at 10:00' })}>
        Show toast
      </Button>
    </>
  ),
};
