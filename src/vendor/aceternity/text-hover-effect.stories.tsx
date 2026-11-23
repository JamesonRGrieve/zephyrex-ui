// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TextHoverEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextHoverEffect } from './text-hover-effect';

const meta: Meta<typeof TextHoverEffect> = { title: 'Aceternity/TextHoverEffect', component: TextHoverEffect, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof TextHoverEffect>;

export const Default: Story = {
  render: () => <div className='h-48 w-full'><TextHoverEffect text='ACET' /></div>,
};
