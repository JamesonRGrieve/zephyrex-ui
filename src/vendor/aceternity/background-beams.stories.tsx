// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundBeams (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundBeams } from './background-beams';

const meta: Meta<typeof BackgroundBeams> = {
  title: 'Aceternity/BackgroundBeams',
  component: BackgroundBeams,
  tags: ['autodocs'],
  
  decorators: [(Story) => <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof BackgroundBeams>;

export const Default: Story = {
  render: () => (
    <BackgroundBeams />
  ),
};
