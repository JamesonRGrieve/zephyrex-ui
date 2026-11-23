// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Carousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './carousel';

const meta: Meta<typeof Carousel> = {
  title: 'shadcn/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  argTypes: { orientation: { control: 'radio', options: ['horizontal', 'vertical'] } },
  args: { orientation: 'horizontal' },
  render: (args) => (
    <Carousel {...args} className='mx-12 w-64'>
      <CarouselContent className={args.orientation === 'vertical' ? 'h-48' : undefined}>
        {[1, 2, 3, 4, 5].map((n) => (
          <CarouselItem key={n}>
            <div className='flex aspect-square items-center justify-center rounded-md border text-3xl font-semibold'>{n}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
};
export default meta;
type Story = StoryObj<typeof Carousel>;

export const Horizontal: Story = {};
export const Looping: Story = { args: { opts: { loop: true } } };
