// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy VariableFontCursorProximity (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { type ComponentProps, useRef } from 'react';
import VariableFontCursorProximity from './variable-font-cursor-proximity';

type Args = Omit<ComponentProps<typeof VariableFontCursorProximity>, 'containerRef'>;

const Demo = (args: Args) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className='flex h-64 w-full items-center justify-center text-4xl font-semibold text-foreground'>
      <VariableFontCursorProximity {...args} containerRef={ref} />
    </div>
  );
};

const meta: Meta<Args> = {
  title: 'Fancy/VariableFontCursorProximity',
  component: Demo,
  tags: ['autodocs'],
  args: { children: 'Move the cursor near me', fromFontVariationSettings: "'wght' 400", toFontVariationSettings: "'wght' 900", radius: 100, falloff: 'linear', },
};
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
