// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HeroLiquidMetal (MIT), unmodified. Its LiquidMetal background is a
// Paper Shaders (Apache-2.0) WebGL shader; its badges carry the Next.js and AI SDK marks,
// third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { HeroLiquidMetal } from './hero-liquid-metal';

// Upstream's default image is the Cult UI site's /cult-icon.svg, which this repo does not serve.
const MARK = `data:image/svg+xml;utf8,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50 6 94 50 50 94 6 50z' fill='black'/></svg>",
)}`;

const meta: Meta<typeof HeroLiquidMetal> = {
  title: 'Cult UI/HeroLiquidMetal',
  component: HeroLiquidMetal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { image: MARK },
};
export default meta;
type Story = StoryObj<typeof HeroLiquidMetal>;

export const Default: Story = {};

export const CustomContent: Story = {
  args: {
    srTitle: 'Zephyrex UI',
    title: 'Zephyrex UI',
    subtitle: 'Animated, tokenized components',
    description: 'Vendored blocks under one design system.',
    ctaProps: { label: 'Read the docs', href: '#docs', target: '_self' },
    techStack: [{ name: 'React', version: 'v19' }, { name: 'Tailwind CSS', version: 'v4' }],
  },
};

export const WithoutCtaOrBadges: Story = {
  args: { showCta: false, showBadges: false },
};

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className='dark bg-background text-foreground'>
        <Story />
      </div>
    ),
  ],
};
