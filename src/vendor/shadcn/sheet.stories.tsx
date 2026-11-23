// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Sheet (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './sheet';

const meta: Meta<typeof SheetContent> = {
  title: 'shadcn/Sheet',
  component: SheetContent,
  tags: ['autodocs'],
  argTypes: { side: { control: 'radio', options: ['top', 'right', 'bottom', 'left'] } },
  args: { side: 'right' },
  render: (args) => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant='outline'>Open sheet</Button>
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes and save.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};
export default meta;
type Story = StoryObj<typeof SheetContent>;

export const Right: Story = {};
export const Left: Story = { args: { side: 'left' } };
