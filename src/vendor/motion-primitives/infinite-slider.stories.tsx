// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives InfiniteSlider (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InfiniteSlider } from './infinite-slider';

const meta: Meta<typeof InfiniteSlider> = {
  title: 'Motion Primitives/InfiniteSlider',
  component: InfiniteSlider,
  tags: ['autodocs'],
  argTypes: {
    gap: { control: { type: 'range', min: 0, max: 64, step: 4 } },
    speed: { control: { type: 'range', min: 10, max: 300, step: 10 } },
    speedOnHover: { control: { type: 'range', min: 0, max: 300, step: 10 } },
    direction: { control: 'radio', options: ['horizontal', 'vertical'] },
    reverse: { control: 'boolean' },
    className: { control: 'text' },
  },
  args: { gap: 24, speed: 60, direction: 'horizontal', reverse: false },
};
export default meta;

type Story = StoryObj<typeof InfiniteSlider>;

const logos = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Soylent'];

export const Marquee: Story = {
  render: (args) => (
    <div className='w-96'>
      <InfiniteSlider {...args}>
        {logos.map((logo) => (
          <span key={logo} className='rounded-md bg-muted px-4 py-2 text-foreground'>
            {logo}
          </span>
        ))}
      </InfiniteSlider>
    </div>
  ),
};

export const SlowOnHover: Story = {
  args: { speed: 80, speedOnHover: 20 },
  render: (args) => (
    <div className='w-96'>
      <InfiniteSlider {...args}>
        {logos.map((logo) => (
          <span key={logo} className='rounded-full bg-primary px-4 py-2 text-primary-foreground'>
            {logo}
          </span>
        ))}
      </InfiniteSlider>
    </div>
  ),
};
