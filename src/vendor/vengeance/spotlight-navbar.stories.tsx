// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI SpotlightNavbar (MIT), unmodified. Its pill
// background classes come from Vengeance's own global stylesheet, which is not vendored.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { SpotlightNavbar } from './spotlight-navbar';

const meta: Meta<typeof SpotlightNavbar> = {
  title: 'Vengeance UI/SpotlightNavbar',
  component: SpotlightNavbar,
  tags: ['autodocs'],
  args: { onItemClick: fn(), defaultActiveIndex: 0 },
};
export default meta;

type Story = StoryObj<typeof SpotlightNavbar>;

export const Default: Story = {};

export const Custom: Story = {
  args: {
    items: [
      { label: 'Overview', href: '#overview' },
      { label: 'Components', href: '#components' },
      { label: 'Tokens', href: '#tokens' },
    ],
    defaultActiveIndex: 1,
  },
};

export const SelectItem: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('link', { name: 'Pricing' }));
    await expect(args.onItemClick).toHaveBeenCalledWith({ label: 'Pricing', href: '#pricing' }, 4);
  },
};
