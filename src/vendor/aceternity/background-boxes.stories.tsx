// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundBoxes (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Boxes } from './background-boxes';

const meta: Meta<typeof Boxes> = {
  title: 'Aceternity/BackgroundBoxes',
  component: Boxes,
  tags: ['autodocs'],
  
  decorators: [(Story) => <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Boxes>;

export const Default: Story = {
  render: () => (
    <Boxes />
  ),
};
