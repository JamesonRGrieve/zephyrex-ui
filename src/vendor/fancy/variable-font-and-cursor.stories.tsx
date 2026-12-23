// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy VariableFontAndCursor (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { type ComponentProps, useRef } from 'react';
import VariableFontAndCursor from './variable-font-and-cursor';

type Args = Omit<ComponentProps<typeof VariableFontAndCursor>, 'containerRef'>;

const Demo = (args: Args) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className='flex h-64 w-full items-center justify-center text-4xl font-semibold text-foreground'>
      <VariableFontAndCursor {...args} containerRef={ref} />
    </div>
  );
};

const meta: Meta<Args> = {
  title: 'Fancy/VariableFontAndCursor',
  component: Demo,
  tags: ['autodocs'],
  args: { children: 'Move the cursor near me', fontVariationMapping: { y: { name: 'wght', min: 100, max: 900 }, x: { name: 'slnt', min: 0, max: -10 } }, },
};
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
