// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI InteractiveHoverButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InteractiveHoverButton } from './interactive-hover-button';

const meta: Meta<typeof InteractiveHoverButton> = {
  title: 'Vengeance UI/InteractiveHoverButton',
  component: InteractiveHoverButton,
  tags: ['autodocs'],
  argTypes: { children: { control: 'text' } },
  args: { children: 'Hover me' },
};
export default meta;

type Story = StoryObj<typeof InteractiveHoverButton>;

export const Default: Story = {};

export const Wide: Story = { args: { className: 'w-48' } };
