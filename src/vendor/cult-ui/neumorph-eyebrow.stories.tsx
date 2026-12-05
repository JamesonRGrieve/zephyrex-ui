// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI NeumorphEyebrow (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { NeumorphEyebrow } from './neumorph-eyebrow';

const meta: Meta<typeof NeumorphEyebrow> = {
  title: 'Cult UI/NeumorphEyebrow',
  component: NeumorphEyebrow,
  tags: ['autodocs'],
  argTypes: { intent: { control: 'radio', options: ['default', 'primary', 'secondary'] } },
  args: { children: 'New release' },
};
export default meta;
type Story = StoryObj<typeof NeumorphEyebrow>;

export const Default: Story = {};
export const Primary: Story = { args: { intent: 'primary' } };
export const Secondary: Story = { args: { intent: 'secondary' } };
