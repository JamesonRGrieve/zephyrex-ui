// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TestimonialsCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { TestimonialsCard } from './testimonials-card';

const portrait = (fill: string, initial: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="${fill}"/><text x="200" y="250" font-size="160" text-anchor="middle" fill="white" font-family="sans-serif">${initial}</text></svg>`,
  )}`;

const meta: Meta<typeof TestimonialsCard> = {
  title: 'Vengeance UI/TestimonialsCard',
  component: TestimonialsCard,
  tags: ['autodocs'],
  argTypes: { autoPlayInterval: { control: { type: 'range', min: 1000, max: 8000, step: 250 } } },
  args: {
    width: 720,
    showNavigation: true,
    showCounter: true,
    autoPlay: false,
    autoPlayInterval: 3000,
    items: [
      { id: 1, title: 'Ada Park, Northwind', description: 'We shipped the landing page in an afternoon.', image: portrait('#7c3aed', 'A') },
      { id: 2, title: 'Bo Lindqvist, Fjord Labs', description: 'Motion that stays out of the way of the content.', image: portrait('#0ea5e9', 'B') },
      { id: 3, title: 'Cy Moreau, Atelier', description: 'Clean markup and easy theming.', image: portrait('#f97316', 'C') },
      { id: 4, title: 'Dee Okafor, Lumen', description: 'Our designers and engineers finally agree.', image: portrait('#10b981', 'D') },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof TestimonialsCard>;

export const Default: Story = {};

export const AutoPlay: Story = { args: { autoPlay: true, showNavigation: false } };

export const Next: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Next card' }));
    await expect(await canvas.findByText('2 / 4')).toBeVisible();
  },
};
