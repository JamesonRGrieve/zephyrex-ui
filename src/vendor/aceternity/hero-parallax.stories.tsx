// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI HeroParallax (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HeroParallax } from './hero-parallax';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof HeroParallax> = { title: 'Aceternity/HeroParallax', component: HeroParallax, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof HeroParallax>;

export const Default: Story = {
  render: () => <HeroParallax products={SAMPLE_IMAGES.concat(SAMPLE_IMAGES).concat(SAMPLE_IMAGES).slice(0, 15).map((src, i) => ({ title: `Product ${i + 1}`, link: '#', thumbnail: src }))} />,
};
