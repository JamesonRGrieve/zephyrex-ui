// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ParallaxScroll (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ParallaxScroll } from './parallax-scroll';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof ParallaxScroll> = { title: 'Aceternity/ParallaxScroll', component: ParallaxScroll, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof ParallaxScroll>;

export const Default: Story = {
  render: () => <ParallaxScroll images={SAMPLE_IMAGES.concat(SAMPLE_IMAGES)} />,
};
