// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CopyButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CopyButton } from './copy-button';

const meta: Meta<typeof CopyButton> = {
  title: 'Vengeance UI/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  argTypes: { code: { control: 'text' } },
  args: { code: 'pnpm add @zephyrex/ui' },
};
export default meta;

type Story = StoryObj<typeof CopyButton>;

export const Default: Story = {};
