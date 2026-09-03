// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Label (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';
import { Label } from './label';

const meta: Meta<typeof Label> = {
  title: 'shadcn/Label',
  component: Label,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Label>;

export const WithInput: Story = {
  render: () => (
    <div className='flex w-72 flex-col gap-2'>
      <Label htmlFor='email'>Email</Label>
      <Input id='email' placeholder='you@example.com' />
    </div>
  ),
};

export const Standalone: Story = { render: () => <Label>Field label</Label> };
