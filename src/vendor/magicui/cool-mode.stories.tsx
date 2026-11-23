// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI CoolMode (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CoolMode } from './cool-mode';

const meta: Meta<typeof CoolMode> = {
  title: 'Magic UI/CoolMode',
  component: CoolMode,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof CoolMode>;

export const Circles: Story = {
  render: () => (
    <CoolMode>
      <button type='button' className='rounded-lg bg-primary px-4 py-2 text-primary-foreground'>
        Click and drag me
      </button>
    </CoolMode>
  ),
};

export const Emoji: Story = {
  render: () => (
    <CoolMode options={{ particle: '🎉', size: 40 }}>
      <button type='button' className='rounded-lg bg-secondary px-4 py-2 text-secondary-foreground'>
        Party mode
      </button>
    </CoolMode>
  ),
};
