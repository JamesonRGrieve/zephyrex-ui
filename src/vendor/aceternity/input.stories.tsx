// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Input (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';

const meta: Meta<typeof Input> = { title: 'Aceternity/Input', component: Input, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  render: () => <div className='w-80'><Input placeholder='you@example.com' aria-label='Email' /></div>,
};
