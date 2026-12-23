// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Pointer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { Pointer } from './pointer';

const meta: Meta<typeof Pointer> = {
  title: 'Magic UI/Pointer',
  component: Pointer,
  tags: ['autodocs'],
  argTypes: { className: { control: 'text' } },
};
export default meta;

type Story = StoryObj<typeof Pointer>;

const Area = ({ children }: { children: ReactNode }) => (
  <div className='relative flex h-64 w-full items-center justify-center rounded-lg border bg-muted text-muted-foreground'>
    Move the mouse over this area
    {children}
  </div>
);

export const Default: Story = {
  render: (args) => (
    <Area>
      <Pointer {...args} />
    </Area>
  ),
};

export const CustomPointer: Story = {
  render: (args) => (
    <Area>
      <Pointer {...args}>
        <span className='block size-4 rounded-full bg-primary' />
      </Pointer>
    </Area>
  ),
};
