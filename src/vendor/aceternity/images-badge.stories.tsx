// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Images Badge (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { SAMPLE_IMAGES } from './samples.fixture';
import { ImagesBadge } from './images-badge';

const meta: Meta<typeof ImagesBadge> = {
  title: 'Aceternity/ImagesBadge',
  component: ImagesBadge,
  tags: ['autodocs'],
  args: { text: 'Join 2,000+ builders', images: SAMPLE_IMAGES.slice(0, 3) },
};
export default meta;
type Story = StoryObj<typeof ImagesBadge>;

export const Default: Story = {};
export const AsLink: Story = { args: { href: 'https://example.com', target: '_blank' } };
export const WideSpread: Story = { args: { hoverSpread: 40, hoverRotation: 20, hoverTranslateY: -40 } };
