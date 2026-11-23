// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy Floating parallax (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Floating, { FloatingElement } from './parallax-floating';

const meta: Meta<typeof Floating> = {
  title: 'Fancy/ParallaxFloating',
  component: Floating,
  tags: ['autodocs'],
  argTypes: { sensitivity: { control: { type: 'range', min: -3, max: 3, step: 0.1 } }, easingFactor: { control: { type: 'range', min: 0.01, max: 0.2, step: 0.01 } } },
  args: { sensitivity: -1, easingFactor: 0.05 },
  render: (args) => (
    <div className='relative h-72 w-full overflow-hidden rounded-lg border'>
      <Floating {...args}>
        <FloatingElement depth={0.5} className='left-[10%] top-[20%]'>
          <div className='size-16 rounded-lg bg-primary' />
        </FloatingElement>
        <FloatingElement depth={2} className='left-[60%] top-[50%]'>
          <div className='size-24 rounded-lg bg-accent' />
        </FloatingElement>
      </Floating>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Floating>;

export const Default: Story = {};
