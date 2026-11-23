// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Notch (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Notch } from './notch';

const meta: Meta<typeof Notch> = { title: 'Aceternity/Notch', component: Notch, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Notch>;

export const Default: Story = {
  render: () => <div className='relative h-80'><Notch items={[{ id: 'theme', label: 'Theme', defaultValue: 'light', options: [{ id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }] }]} /></div>,
};
