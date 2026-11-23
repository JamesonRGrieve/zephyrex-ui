// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ScrollAndSwapText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useRef } from 'react';
import ScrollAndSwapText from './scroll-and-swap-text';

const Demo = ({ children }: { children: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className='h-64 overflow-y-auto rounded-md border'>
      <div className='flex h-[600px] items-center justify-center text-4xl font-semibold text-foreground'>
        <ScrollAndSwapText containerRef={ref}>{children}</ScrollAndSwapText>
      </div>
    </div>
  );
};

const meta: Meta<typeof Demo> = {
  title: 'Fancy/ScrollAndSwapText',
  component: Demo,
  tags: ['autodocs'],
  args: { children: 'Scroll to swap' },
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
