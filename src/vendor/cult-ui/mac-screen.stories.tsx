// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI MacScreen (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MacScreen } from './mac-screen';

const meta: Meta<typeof MacScreen> = {
  title: 'Cult UI/MacScreen',
  component: MacScreen,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof MacScreen>;

export const Default: Story = {};
export const CustomContent: Story = {
  args: { gifUrl: 'https://placehold.co/320x240/png', alt: 'Placeholder screen' },
};
