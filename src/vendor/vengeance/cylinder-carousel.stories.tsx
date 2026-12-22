// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CylinderCarousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CylinderCarousel } from './cylinder-carousel';

const card = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="357"><rect width="250" height="357" fill="hsl(${hue} 65% 55%)"/></svg>`,
  )}`;

const meta: Meta<typeof CylinderCarousel> = {
  title: 'Vengeance UI/CylinderCarousel',
  component: CylinderCarousel,
  tags: ['autodocs'],
  argTypes: {
    animationDuration: { control: { type: 'range', min: 4, max: 60, step: 1 } },
    cardWidth: { control: { type: 'range', min: 120, max: 320, step: 10 } },
  },
  args: {
    images: Array.from({ length: 10 }, (_, i) => ({ src: card(i * 36), alt: `Card ${i + 1}` })),
    animationDuration: 32,
    cardWidth: 250,
  },
};
export default meta;

type Story = StoryObj<typeof CylinderCarousel>;

export const Default: Story = {};

export const Small: Story = { args: { cardWidth: 150, animationDuration: 16 } };
