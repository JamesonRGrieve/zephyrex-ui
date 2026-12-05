// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI MergingBubbles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MergingBubbles, NextLogo, VercelLogo } from './merging-bubbles';

const meta: Meta<typeof MergingBubbles> = {
  title: 'Cult UI/MergingBubbles',
  component: MergingBubbles,
  tags: ['autodocs'],
  argTypes: { size: { control: 'radio', options: ['xs', 'sm', 'md', 'lg'] } },
  args: { startIcon: <NextLogo />, endIcon: <VercelLogo /> },
};
export default meta;
type Story = StoryObj<typeof MergingBubbles>;

export const Default: Story = {};
export const Large: Story = { args: { size: 'lg' } };
export const NoPlus: Story = { args: { size: 'sm', showPlus: false } };
export const Empty: Story = { args: { startIcon: undefined, endIcon: undefined, size: 'xs' } };
