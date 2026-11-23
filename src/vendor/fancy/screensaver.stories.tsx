// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy Screensaver (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useRef } from 'react';
import Screensaver from './screensaver';

const Demo = ({ speed }: { speed: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className='relative h-72 w-full overflow-hidden rounded-lg border'>
      <Screensaver containerRef={ref} speed={speed}>
        <div className='rounded-md bg-primary px-4 py-2 text-primary-foreground'>DVD</div>
      </Screensaver>
    </div>
  );
};

const meta: Meta<typeof Demo> = {
  title: 'Fancy/Screensaver',
  component: Demo,
  tags: ['autodocs'],
  argTypes: { speed: { control: { type: 'range', min: 0.5, max: 10, step: 0.5 } } },
  args: { speed: 3 },
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Default: Story = {};
