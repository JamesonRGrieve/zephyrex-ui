// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy CenterUnderline (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import CenterUnderline from './underline-center';

const meta: Meta<typeof CenterUnderline> = {
  title: 'Fancy/CenterUnderline',
  component: CenterUnderline,
  tags: ['autodocs'],
  argTypes: {  underlineHeightRatio: { control: { type: 'range', min: 0.05, max: 0.3, step: 0.01 } } },
  args: { children: 'Hover this link', underlineHeightRatio: 0.1 },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof CenterUnderline>;

export const Default: Story = {};
export const AsLink: Story = { args: { as: 'a' } };
