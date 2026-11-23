// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI SquigglyText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SquigglyText } from './squiggly-text';

const meta: Meta<typeof SquigglyText> = { title: 'Aceternity/SquigglyText', component: SquigglyText, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof SquigglyText>;

export const Default: Story = {
  render: () => <h2 className='text-5xl font-bold'><SquigglyText>Squiggly</SquigglyText></h2>,
};
