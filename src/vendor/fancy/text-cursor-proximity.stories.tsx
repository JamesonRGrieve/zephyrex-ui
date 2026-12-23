// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy TextCursorProximity (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { type ComponentProps, useRef } from 'react';
import TextCursorProximity from './text-cursor-proximity';

type Args = Omit<ComponentProps<typeof TextCursorProximity>, 'containerRef'>;

const Demo = (args: Args) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className='flex h-64 w-full items-center justify-center text-4xl font-semibold text-foreground'>
      <TextCursorProximity {...args} containerRef={ref} />
    </div>
  );
};

const meta: Meta<Args> = {
  title: 'Fancy/TextCursorProximity',
  component: Demo,
  tags: ['autodocs'],
  args: { children: 'Move the cursor near me', styles: { transform: { from: 'scale(1)', to: 'scale(1.4)' }, color: { from: '#71717a', to: '#7c3aed' } }, radius: 100, falloff: 'linear', },
};
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
