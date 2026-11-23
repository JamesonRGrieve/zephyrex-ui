// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI SpotlightNew (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Spotlight } from './spotlight-new';

const meta: Meta<typeof Spotlight> = {
  title: 'Aceternity/SpotlightNew',
  component: Spotlight,
  tags: ['autodocs'],
  
  decorators: [(Story) => <div className='relative flex h-80 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Spotlight>;

export const Default: Story = {
  render: () => (
    <Spotlight />
  ),
};
