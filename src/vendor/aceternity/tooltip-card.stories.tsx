// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TooltipCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './tooltip-card';

const meta: Meta<typeof Tooltip> = { title: 'Aceternity/TooltipCard', component: Tooltip, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => <p className='text-lg'>Hover <Tooltip content='A friendly explanation.'><span className='underline'>this word</span></Tooltip> to learn more.</p>,
};
