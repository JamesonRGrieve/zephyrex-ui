// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CursorCard (MIT), unmodified. Hover the linked
// words: a preview card follows the pointer.
import type { Meta, StoryObj } from '@storybook/react';
import { CursorCard } from './cursor-card';

const swatch = (fill: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140"><rect width="240" height="140" fill="${fill}"/><text x="120" y="80" font-size="22" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`;

const meta: Meta<typeof CursorCard> = {
  title: 'Vengeance UI/CursorCard',
  component: CursorCard,
  tags: ['autodocs'],
  args: {
    children: 'Lisbon',
    image: swatch('#f97316', 'Lisbon'),
    description: 'A hilly coastal capital known for its trams, tiles and pastel facades.',
    href: '#',
  },
};
export default meta;

type Story = StoryObj<typeof CursorCard>;

export const Inline: Story = {
  render: (args) => (
    <p className='max-w-md text-lg leading-relaxed'>
      Last spring we spent two weeks in <CursorCard {...args} />, then took the train north to{' '}
      <CursorCard {...args} image={swatch('#0ea5e9', 'Porto')} description='The river city of port wine and bridges.'>
        Porto
      </CursorCard>
      .
    </p>
  ),
};

export const Standalone: Story = {};
