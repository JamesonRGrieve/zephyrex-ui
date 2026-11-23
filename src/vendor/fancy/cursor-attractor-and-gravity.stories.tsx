// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy CursorAttractorGravity (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Gravity, { MatterBody } from './cursor-attractor-and-gravity';

const meta: Meta<typeof Gravity> = {
  title: 'Fancy/CursorAttractorGravity',
  component: Gravity,
  tags: ['autodocs'],
  argTypes: { debug: { control: 'boolean' }, autoStart: { control: 'boolean' }, addTopWall: { control: 'boolean' } },
  args: { autoStart: true, addTopWall: true },
  render: (args) => (
    <div className='relative h-80 w-full overflow-hidden rounded-lg border'>
      <Gravity {...args} className='h-full w-full'>
        {['react', 'motion', 'matter', 'tailwind'].map((word, i) => (
          <MatterBody key={word} x={`${20 + i * 20}%`} y='10%'>
            <div className='rounded-full bg-primary px-4 py-2 text-primary-foreground'>{word}</div>
          </MatterBody>
        ))}
      </Gravity>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Gravity>;

export const Default: Story = {};
