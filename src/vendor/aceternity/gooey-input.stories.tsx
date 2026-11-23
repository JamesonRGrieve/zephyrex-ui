// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI GooeyInput (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GooeyInput } from './gooey-input';

const meta: Meta<typeof GooeyInput> = { title: 'Aceternity/GooeyInput', component: GooeyInput, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof GooeyInput>;

export const Default: Story = {
  render: () => <GooeyInput placeholder='Search components…' />,
};
