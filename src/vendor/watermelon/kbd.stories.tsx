// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Watermelon UI Kbd (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Kbd, KbdGroup } from './kbd';

const meta: Meta<typeof Kbd> = {
  title: 'Watermelon UI/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: { children: 'K' },
};
export default meta;

type Story = StoryObj<typeof Kbd>;

export const Single: Story = {};

export const Combo: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  ),
};
