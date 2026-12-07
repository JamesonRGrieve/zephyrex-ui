// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AppleKeyboard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AppleKeyboard } from './apple-keyboard';

const meta: Meta<typeof AppleKeyboard> = {
  title: 'Cult UI/AppleKeyboard',
  component: AppleKeyboard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof AppleKeyboard>;

export const Default: Story = {};
