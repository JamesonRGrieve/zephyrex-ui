// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI LayoutTextFlip (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LayoutTextFlip } from './layout-text-flip';


const meta: Meta<typeof LayoutTextFlip> = { title: 'Aceternity/LayoutTextFlip', component: LayoutTextFlip, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof LayoutTextFlip>;

export const Default: Story = {
  render: () => <LayoutTextFlip text='Welcome to ' words={['Aceternity UI', 'Fight Club', 'The Matrix']} />,
};
