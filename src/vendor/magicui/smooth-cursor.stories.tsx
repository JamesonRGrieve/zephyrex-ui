// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI SmoothCursor (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SmoothCursor } from './smooth-cursor';

const meta: Meta<typeof SmoothCursor> = {
  title: 'Magic UI/SmoothCursor',
  component: SmoothCursor,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: { springConfig: { control: 'object' } },
  decorators: [
    (Story) => (
      <div className='flex h-80 items-center justify-center text-muted-foreground'>
        Move a mouse anywhere on the page (desktop pointers only).
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof SmoothCursor>;

export const Default: Story = {};

export const CustomCursor: Story = {
  args: { cursor: <span className='block size-5 rounded-full border-2 border-primary' /> },
};

export const Loose: Story = { args: { springConfig: { damping: 15, stiffness: 120, mass: 1, restDelta: 0.001 } } };
