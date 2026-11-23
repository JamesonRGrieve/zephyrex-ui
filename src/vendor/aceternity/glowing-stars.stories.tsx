// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI GlowingStars (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GlowingStarsBackgroundCard, GlowingStarsDescription, GlowingStarsTitle } from './glowing-stars';

const meta: Meta<typeof GlowingStarsBackgroundCard> = {
  title: 'Aceternity/GlowingStars',
  component: GlowingStarsBackgroundCard,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof GlowingStarsBackgroundCard>;

export const Default: Story = {
  render: () => (
    <GlowingStarsBackgroundCard>
      <GlowingStarsTitle>Next.js 14</GlowingStarsTitle>
      <GlowingStarsDescription>The power of full-stack to the frontend.</GlowingStarsDescription>
    </GlowingStarsBackgroundCard>
  ),
};
