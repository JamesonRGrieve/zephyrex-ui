// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AppleWatchUltra (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { AppleWatchUltra } from './apple-watch-ultra';

const meta: Meta<typeof AppleWatchUltra> = {
  title: 'Cult UI/AppleWatchUltra',
  component: AppleWatchUltra,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof AppleWatchUltra>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Altitude' }));
    await expect(await canvas.findByText('ft', { selector: 'div:not(button div)' })).toBeInTheDocument();
  },
};
