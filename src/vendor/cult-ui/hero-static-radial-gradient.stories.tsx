// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI HeroStaticRadialGradient (MIT), unmodified. Its StaticRadialGradient background is a
// Paper Shaders (Apache-2.0) WebGL shader; its badges carry the Next.js and AI SDK marks,
// third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { HeroStaticRadialGradient } from './hero-static-radial-gradient';

const meta: Meta<typeof HeroStaticRadialGradient> = {
  title: 'Cult UI/HeroStaticRadialGradient',
  component: HeroStaticRadialGradient,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {},
};
export default meta;
type Story = StoryObj<typeof HeroStaticRadialGradient>;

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
