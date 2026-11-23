// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Meteors (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Meteors } from './meteors';

const meta: Meta<typeof Meteors> = {
  title: 'Aceternity/Meteors',
  component: Meteors,
  tags: ['autodocs'],
  
  decorators: [(Story) => <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Meteors>;

export const Default: Story = {
  render: () => (
    <Meteors number={20} />
  ),
};
