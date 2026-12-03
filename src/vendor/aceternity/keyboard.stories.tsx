// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Keyboard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Keyboard } from './keyboard';

const meta: Meta<typeof Keyboard> = { title: 'Aceternity/Keyboard', component: Keyboard, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Keyboard>;

export const Default: Story = {};
export const WithPreview: Story = {
  args: { showPreview: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const esc = canvas.getByText('esc').closest('button') as HTMLButtonElement;
    await userEvent.pointer({ keys: '[MouseLeft>]', target: esc });
    await expect(esc).toHaveClass('scale-[0.98]');
    await userEvent.pointer({ keys: '[/MouseLeft]', target: esc });
  },
};
