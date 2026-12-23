// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ShareSheet (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, screen, userEvent, within } from 'storybook/test';
import { ShareSheet } from './share-sheet';

const meta: Meta<typeof ShareSheet> = {
  title: 'Vengeance UI/ShareSheet',
  component: ShareSheet,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'message', 'compact'] },
    theme: { control: 'inline-radio', options: ['auto', 'dark', 'light'] },
  },
  args: { url: 'https://example.com/story', title: 'Share this page', variant: 'default', theme: 'auto', onShare: fn() },
};
export default meta;

type Story = StoryObj<typeof ShareSheet>;

export const Default: Story = {};

export const WithMessage: Story = { args: { variant: 'message', initialOpen: true } };

export const Compact: Story = { args: { variant: 'compact', initialOpen: true } };

export const Light: Story = { args: { theme: 'light', initialOpen: true } };

export const InvalidUrl: Story = { args: { url: 'not a url', initialOpen: true } };

export const OpenQr: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Share' }));
    // The sheet is portalled to document.body.
    await userEvent.click(await screen.findByRole('button', { name: 'More' }));
    await userEvent.click(screen.getByRole('button', { name: /Share via QR/ }));
    await expect(screen.getByRole('img', { name: 'Scannable QR code for the shared link' })).toBeVisible();
  },
};
