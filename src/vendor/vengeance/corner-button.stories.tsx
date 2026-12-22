// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CornerButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CornerButton } from './corner-button';

const meta: Meta<typeof CornerButton> = {
  title: 'Vengeance UI/CornerButton',
  component: CornerButton,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    accentColor: { control: 'color' },
    showIcon: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Start designing', accentColor: '#e5ff00', showIcon: true, disabled: false },
  decorators: [(Story) => <div className='flex h-48 items-center justify-center'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof CornerButton>;

export const Default: Story = {};

export const Cyan: Story = { args: { accentColor: '#00ccff', children: 'Launch' } };

export const NoIcon: Story = { args: { showIcon: false } };
