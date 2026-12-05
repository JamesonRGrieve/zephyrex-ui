// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI DistortedGlass (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DistortedGlass } from './distorted-glass';

const meta: Meta<typeof DistortedGlass> = {
  title: 'Cult UI/DistortedGlass',
  component: DistortedGlass,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='relative w-[640px] bg-gradient-to-r from-fuchsia-500 to-sky-500 p-8'>
        <p className='text-white'>Content behind the glass</p>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof DistortedGlass>;

export const Default: Story = {};
export const AlwaysVisible: Story = { args: { className: 'block' } };
