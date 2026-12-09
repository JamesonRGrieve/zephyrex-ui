// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GenerateAnything tabs (MIT), unmodified.
// Its copy and panel icons name Vercel, OpenAI and X, third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import GenerateAnything from './tabs-illustration-vercel';

const meta: Meta<typeof GenerateAnything> = {
  title: 'Cult UI/TabsIllustrationVercel',
  component: GenerateAnything,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof GenerateAnything>;

export const Default: Story = {};
export const CustomFeatures: Story = {
  args: {
    title: 'Make something',
    features: [
      { id: 'text', title: 'Write', description: 'Draft copy with any model.' },
      { id: 'image', title: 'Draw', description: 'Sketch an image from a prompt.', badge: 'Beta' },
    ],
  },
};
