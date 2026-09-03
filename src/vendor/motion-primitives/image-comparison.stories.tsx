// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives ImageComparison (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ImageComparison, ImageComparisonImage, ImageComparisonSlider } from './image-comparison';

const meta: Meta<typeof ImageComparison> = {
  title: 'Motion Primitives/ImageComparison',
  component: ImageComparison,
  tags: ['autodocs'],
  argTypes: {
    enableHover: { control: 'boolean' },
    className: { control: 'text' },
    springOptions: { control: 'object' },
  },
  args: { enableHover: false, className: 'aspect-video w-80 rounded-lg border border-border' },
};
export default meta;

type Story = StoryObj<typeof ImageComparison>;

const before = 'https://placehold.co/640x360/1e1b4b/ffffff?text=Before';
const after = 'https://placehold.co/640x360/7c3aed/ffffff?text=After';

export const DragToCompare: Story = {
  render: (args) => (
    <ImageComparison {...args}>
      <ImageComparisonImage src={before} alt='Before' position='left' />
      <ImageComparisonImage src={after} alt='After' position='right' />
      <ImageComparisonSlider className='w-1 bg-primary'>
        <div className='absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary' />
      </ImageComparisonSlider>
    </ImageComparison>
  ),
};

export const HoverToCompare: Story = {
  args: { enableHover: true },
  render: (args) => (
    <ImageComparison {...args}>
      <ImageComparisonImage src={before} alt='Before' position='left' />
      <ImageComparisonImage src={after} alt='After' position='right' />
      <ImageComparisonSlider className='w-0.5 bg-foreground' />
    </ImageComparison>
  ),
};
