// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy SimpleCarousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import SimpleMarquee from './simple-carousel';

const meta: Meta<typeof SimpleMarquee> = {
  title: 'Fancy/SimpleCarousel',
  component: SimpleMarquee,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'radio', options: ['left', 'right', 'up', 'down'] },
    baseVelocity: { control: { type: 'range', min: 1, max: 30, step: 1 } },
    slowdownOnHover: { control: 'boolean' },
    draggable: { control: 'boolean' },
  },
  args: { direction: 'left', baseVelocity: 8, slowdownOnHover: true, repeat: 3 },
  render: (args) => (
    <div className='w-full overflow-hidden rounded-lg border py-4'>
      <SimpleMarquee {...args}>
        {['Zephyrex', 'Motion', 'Fancy', 'Tokens'].map((w) => (
          <span key={w} className='mx-6 text-2xl font-semibold text-foreground'>
            {w}
          </span>
        ))}
      </SimpleMarquee>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof SimpleMarquee>;

export const Left: Story = {};
export const Right: Story = { args: { direction: 'right' } };
