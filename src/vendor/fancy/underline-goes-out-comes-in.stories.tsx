// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy GoesOutComesInUnderline (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import GoesOutComesInUnderline from './underline-goes-out-comes-in';

const meta: Meta<typeof GoesOutComesInUnderline> = {
  title: 'Fancy/GoesOutComesInUnderline',
  component: GoesOutComesInUnderline,
  tags: ['autodocs'],
  argTypes: { direction: { control: 'radio', options: ['left', 'right'] }, underlineHeightRatio: { control: { type: 'range', min: 0.05, max: 0.3, step: 0.01 } } },
  args: { children: 'Hover this link', underlineHeightRatio: 0.1 },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof GoesOutComesInUnderline>;

export const Default: Story = {};
export const AsLink: Story = { args: { as: 'a' } };
