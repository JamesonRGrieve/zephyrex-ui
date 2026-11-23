// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Kbd (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Kbd, KbdGroup } from './kbd';

const meta: Meta<typeof Kbd> = { title: 'shadcn/Kbd', component: Kbd, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Kbd>;

export const Single: Story = { render: () => <Kbd>Esc</Kbd> };
export const Combination: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
};
