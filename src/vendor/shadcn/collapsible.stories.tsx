// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Collapsible (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible';

const meta: Meta<typeof Collapsible> = { title: 'shadcn/Collapsible', component: Collapsible, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Collapsible>;

export const Default: Story = {
  render: () => (
    <Collapsible className='w-72 space-y-2'>
      <CollapsibleTrigger className='text-sm font-medium'>Show repositories</CollapsibleTrigger>
      <CollapsibleContent className='rounded-md border px-4 py-2 text-sm'>zephyrex-ui</CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Show repositories' }));
    await expect(canvas.getByText('zephyrex-ui')).toBeVisible();
  },
};
