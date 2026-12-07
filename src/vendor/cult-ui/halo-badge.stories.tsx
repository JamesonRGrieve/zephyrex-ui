// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HaloBadge (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HaloBadge } from './halo-badge';

const meta: Meta<typeof HaloBadge> = {
  title: 'Cult UI/HaloBadge',
  component: HaloBadge,
  tags: ['autodocs'],
  args: { children: 'New' },
  argTypes: { variant: { control: 'radio', options: ['default', 'secondary', 'destructive', 'outline'] } },
};
export default meta;
type Story = StoryObj<typeof HaloBadge>;

export const Default: Story = {};
export const Live: Story = { args: { live: true, children: 'Live' } };
export const Count: Story = { args: { tabularNums: true, children: '7' } };
export const Destructive: Story = { args: { variant: 'destructive', children: 'Failed' } };
export const Solid: Story = { args: { translucent: false, interactive: false, variant: 'outline' } };
