// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI PopButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PopButton } from './pop-button';

const meta: Meta<typeof PopButton> = {
  title: 'Vengeance UI/PopButton',
  component: PopButton,
  tags: ['autodocs'],
  argTypes: { children: { control: 'text' }, disabled: { control: 'boolean' } },
  args: { children: 'Learn More', disabled: false },
};
export default meta;

type Story = StoryObj<typeof PopButton>;

export const Default: Story = {};

export const Disabled: Story = { args: { disabled: true } };
