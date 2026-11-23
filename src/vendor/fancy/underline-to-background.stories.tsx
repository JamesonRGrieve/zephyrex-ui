// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy UnderlineToBackground (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import UnderlineToBackground from './underline-to-background';

const meta: Meta<typeof UnderlineToBackground> = {
  title: 'Fancy/UnderlineToBackground',
  component: UnderlineToBackground,
  tags: ['autodocs'],
  argTypes: {  underlineHeightRatio: { control: { type: 'range', min: 0.05, max: 0.3, step: 0.01 } } },
  args: { children: 'Hover this link', targetTextColor: '#ffffff', underlineHeightRatio: 0.1 },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof UnderlineToBackground>;

export const Default: Story = {};
export const AsLink: Story = { args: { as: 'a' } };
