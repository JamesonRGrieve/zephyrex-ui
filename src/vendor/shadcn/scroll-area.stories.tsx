// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui ScrollArea (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea, ScrollBar } from './scroll-area';

const meta: Meta<typeof ScrollArea> = {
  title: 'shadcn/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
  argTypes: { type: { control: 'radio', options: ['auto', 'always', 'scroll', 'hover'] } },
  args: { type: 'hover' },
};
export default meta;

type Story = StoryObj<typeof ScrollArea>;

const TAGS = Array.from({ length: 40 }, (_, i) => `v1.2.0-beta.${40 - i}`);

export const Vertical: Story = {
  render: (args) => (
    <ScrollArea {...args} className='h-72 w-48 rounded-md border'>
      <div className='p-4'>
        <h4 className='mb-4 text-sm font-medium text-foreground'>Tags</h4>
        {TAGS.map((tag) => (
          <div key={tag} className='border-b py-2 text-sm text-muted-foreground'>
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: (args) => (
    <ScrollArea {...args} className='w-96 rounded-md border whitespace-nowrap'>
      <div className='flex w-max gap-4 p-4'>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className='flex h-24 w-32 items-center justify-center rounded-md bg-muted text-muted-foreground'>
            Card {i + 1}
          </div>
        ))}
      </div>
      <ScrollBar orientation='horizontal' />
    </ScrollArea>
  ),
};
