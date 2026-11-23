// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Resizable (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './resizable';

const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'shadcn/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  argTypes: { direction: { control: 'radio', options: ['horizontal', 'vertical'] } },
  args: { direction: 'horizontal' },
  render: (args) => (
    <ResizablePanelGroup {...args} className='h-48 max-w-md rounded-lg border'>
      <ResizablePanel defaultSize={50}>
        <div className='flex h-full items-center justify-center'>One</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={50}>
        <div className='flex h-full items-center justify-center'>Two</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof ResizablePanelGroup>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { direction: 'vertical' } };
