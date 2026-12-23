// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ImageCollage (MIT), unmodified. Click to toggle
// between the scattered and the lined-up layout.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { ImageCollage } from './image-collage';

const tile = (fill: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><rect width="160" height="200" fill="${fill}"/><text x="80" y="110" font-size="28" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`;

const meta: Meta<typeof ImageCollage> = {
  title: 'Vengeance UI/ImageCollage',
  component: ImageCollage,
  tags: ['autodocs'],
  args: {
    images: [
      { src: tile('#7c3aed', '1'), x: 90, y: -10, rotate: -10, alt: 'Violet' },
      { src: tile('#0ea5e9', '2'), x: 40, y: 20, rotate: 6, alt: 'Sky' },
      { src: tile('#f97316', '3'), x: 0, y: -18, rotate: -3, alt: 'Orange' },
      { src: tile('#10b981', '4'), x: -40, y: 16, rotate: 9, alt: 'Emerald' },
      { src: tile('#e11d48', '5'), x: -90, y: -6, rotate: -7, alt: 'Rose' },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof ImageCollage>;

export const Scattered: Story = {};

export const Organised: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('Click anywhere to toggle the layout'));
    await expect(canvas.getByRole('img', { name: 'Violet' }).parentElement).not.toHaveClass('shadow-lg');
  },
};
