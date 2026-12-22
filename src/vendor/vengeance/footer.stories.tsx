// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI Footer (MIT), unmodified.
// The lighting layers, `font-serif-elegant` and `wordmark-gradient` are styled by
// Vengeance's own global stylesheet (not vendored), so they render plain here.
import type { Meta, StoryObj } from '@storybook/react';
import Footer from './footer';

const meta: Meta<typeof Footer> = {
  title: 'Vengeance UI/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof Footer>;

export const Default: Story = {};
