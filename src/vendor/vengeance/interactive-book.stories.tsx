// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI InteractiveBook (MIT), unmodified. Click the
// cover to open it; click a page or use the arrow keys to turn, Escape to close.
import type { Meta, StoryObj } from '@storybook/react';
import InteractiveBook from './interactive-book';

const cover = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="350" height="500" fill="url(#g)"/><circle cx="175" cy="190" r="80" fill="#fbbf24" opacity=".85"/></svg>',
)}`;

const meta: Meta<typeof InteractiveBook> = {
  title: 'Vengeance UI/InteractiveBook',
  component: InteractiveBook,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    coverImage: cover,
    bookTitle: 'The Quiet Harbour',
    bookAuthor: 'M. Reyes',
    width: 300,
    height: 420,
    pages: [
      {
        pageNumber: 1,
        title: 'Chapter One',
        content: <p>The harbour was quiet before dawn, the boats tied in neat rows.</p>,
        backContent: <p>A map of the bay, drawn in pencil, filled the page.</p>,
      },
      { pageNumber: 2, title: 'Chapter Two', content: <p>By noon the storm had reached the outer islands.</p> },
      { pageNumber: 3, title: 'Chapter Three', content: <p>When the wind dropped, the town came down to the water.</p> },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof InteractiveBook>;

export const Default: Story = {};

export const Large: Story = { args: { width: 360, height: 520 } };
