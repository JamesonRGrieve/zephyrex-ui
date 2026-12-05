// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI Typewriter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Typewriter } from './typewriter';

const meta: Meta<typeof Typewriter> = {
  title: 'Cult UI/Typewriter',
  component: Typewriter,
  tags: ['autodocs'],
  args: {
    delay: 0.5,
    baseText: 'Build me a ',
    texts: ['landing page', 'pricing table', 'settings screen'],
  },
};
export default meta;
type Story = StoryObj<typeof Typewriter>;

export const Default: Story = {};
export const NoBaseText: Story = { args: { baseText: '', delay: 0 } };
