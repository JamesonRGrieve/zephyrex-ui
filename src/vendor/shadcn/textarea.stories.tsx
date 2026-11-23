// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Textarea (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Textarea } from './textarea';

const meta: Meta<typeof Textarea> = {
  title: 'shadcn/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: { disabled: { control: 'boolean' }, placeholder: { control: 'text' } },
  args: { placeholder: 'Type your message here.', disabled: false, 'aria-label': 'Message' },
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByRole('textbox', { name: 'Message' });
    await userEvent.type(box, 'Hello');
    await expect(box).toHaveValue('Hello');
  },
};
export const Disabled: Story = { args: { disabled: true } };
