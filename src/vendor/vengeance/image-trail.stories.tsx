// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ImageTrail (MIT), unmodified. Move the pointer
// across the panel. The upstream default images are remote Unsplash photos; these stories
// pass local ones.
import type { Meta, StoryObj } from '@storybook/react';
import { ImageTrail } from './image-trail';

const card = (fill: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect width="120" height="160" fill="${fill}"/><text x="60" y="92" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`;

const images = [
  { src: card('#7c3aed', 'A'), alt: 'Violet card' },
  { src: card('#0ea5e9', 'B'), alt: 'Sky card' },
  { src: card('#f97316', 'C'), alt: 'Orange card' },
  { src: card('#10b981', 'D'), alt: 'Emerald card' },
];

const meta: Meta<typeof ImageTrail> = {
  title: 'Vengeance UI/ImageTrail',
  component: ImageTrail,
  tags: ['autodocs'],
  argTypes: {
    threshold: { control: { type: 'range', min: 0, max: 300, step: 10 } },
    duration: { control: { type: 'range', min: 200, max: 3000, step: 100 } },
    maxItems: { control: { type: 'range', min: 1, max: 20, step: 1 } },
    rotationRange: { control: { type: 'range', min: 0, max: 90, step: 5 } },
  },
  args: {
    images,
    threshold: 80,
    minDelay: 50,
    duration: 1000,
    maxItems: 8,
    rotationRange: 40,
    disabled: false,
    className: 'flex h-96 w-full items-center justify-center rounded-xl border',
    children: <p className='text-2xl font-semibold text-muted-foreground'>Move your pointer here</p>,
  },
};
export default meta;

type Story = StoryObj<typeof ImageTrail>;

export const Default: Story = {};

export const Dense: Story = { args: { threshold: 30, maxItems: 16, duration: 1600 } };

export const Disabled: Story = { args: { disabled: true } };
