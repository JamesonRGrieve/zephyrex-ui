// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Carousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Carousel, CarouselContent, CarouselIndicator, CarouselItem, CarouselNavigation } from './carousel';

const meta: Meta<typeof Carousel> = {
  title: 'Motion Primitives/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  argTypes: {
    initialIndex: { control: { type: 'number', min: 0 } },
    index: { control: { type: 'number', min: 0 } },
    disableDrag: { control: 'boolean' },
    className: { control: 'text' },
    onIndexChange: { action: 'indexChange' },
  },
  args: { initialIndex: 0, disableDrag: false, className: 'w-72' },
};
export default meta;

type Story = StoryObj<typeof Carousel>;

const slides = ['Slide one', 'Slide two', 'Slide three', 'Slide four'];

export const WithControls: Story = {
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className='px-2'>
            <div className='flex h-40 items-center justify-center rounded-lg border border-border bg-muted text-foreground'>
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNavigation alwaysShow />
      <CarouselIndicator />
    </Carousel>
  ),
};

export const DragDisabled: Story = {
  args: { disableDrag: true },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className='px-2'>
            <div className='flex h-40 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNavigation />
    </Carousel>
  ),
};
