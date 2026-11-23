// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui HoverCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card';

const meta: Meta<typeof HoverCard> = { title: 'shadcn/HoverCard', component: HoverCard, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof HoverCard>;

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger href='#' className='text-sm underline'>
        @zephyrex
      </HoverCardTrigger>
      <HoverCardContent className='text-sm'>The Zephyrex UI library.</HoverCardContent>
    </HoverCard>
  ),
};

export const OpenByDefault: Story = {
  render: () => (
    <HoverCard defaultOpen>
      <HoverCardTrigger href='#'>@zephyrex</HoverCardTrigger>
      <HoverCardContent>Shown on load.</HoverCardContent>
    </HoverCard>
  ),
};
