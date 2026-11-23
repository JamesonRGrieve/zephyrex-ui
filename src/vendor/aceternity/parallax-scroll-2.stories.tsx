// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ParallaxScroll2 (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ParallaxScrollSecond } from './parallax-scroll-2';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof ParallaxScrollSecond> = { title: 'Aceternity/ParallaxScroll2', component: ParallaxScrollSecond, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ParallaxScrollSecond>;

export const Default: Story = {
  render: () => <ParallaxScrollSecond images={SAMPLE_IMAGES.concat(SAMPLE_IMAGES)} />,
};
