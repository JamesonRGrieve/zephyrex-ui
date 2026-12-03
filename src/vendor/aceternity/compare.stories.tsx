// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Compare (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { Compare } from './compare';

const meta: Meta<typeof Compare> = {
  title: 'Aceternity/Compare',
  component: Compare,
  tags: ['autodocs'],
  args: { firstImage: sampleImage(0, 'Before'), secondImage: sampleImage(1, 'After'), className: 'h-[250px] w-[250px] md:h-[400px] md:w-[400px]' },
};
export default meta;
type Story = StoryObj<typeof Compare>;

export const Hover: Story = { args: { slideMode: 'hover' } };
export const Drag: Story = { args: { slideMode: 'drag', showHandlebar: true } };
export const Autoplay: Story = { args: { autoplay: true, autoplayDuration: 3000 } };
