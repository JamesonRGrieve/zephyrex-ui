// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TestimonialsCard2 (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TestimonialsCard2 } from './testinomial-card2';

const avatar = (seed: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" fill="#7c3aed"/><text x="18" y="24" font-size="16" text-anchor="middle" fill="white" font-family="sans-serif">${seed}</text></svg>`,
  )}`;

const meta: Meta<typeof TestimonialsCard2> = {
  title: 'Vengeance UI/TestimonialsCard2',
  component: TestimonialsCard2,
  tags: ['autodocs'],
  args: {
    items: [
      {
        title: 'Ada Park',
        company: 'Northwind',
        description: 'We dropped the component in and shipped the landing page the same afternoon.',
        image: avatar('A'),
        href: 'https://x.com',
      },
      {
        title: 'Bo Lindqvist',
        company: 'Fjord Labs',
        description: 'The motion is subtle enough for a product UI and still feels alive.',
        image: avatar('B'),
      },
      {
        title: 'Cy Moreau',
        description: 'Clean markup, easy to theme, no surprises.',
        image: avatar('C'),
        href: 'https://x.com',
      },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof TestimonialsCard2>;

export const Row: Story = {};

export const Single: Story = { args: { items: [{ title: 'Solo', description: 'Just one voice.', image: avatar('S') }] } };
