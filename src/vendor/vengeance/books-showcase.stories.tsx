// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI BooksShowcase (MIT), unmodified. Renders with three.js.
// The books below are made up; covers come from the component's generated placeholder or a small
// painter, so no third-party cover art is shipped. Hover a book and click (or press Enter) to open it.
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { type BookCfg, BooksShowcase } from './books-showcase';

const stripes =
  (bg: string, ink: string, title: string) => (x: CanvasRenderingContext2D, w: number, h: number) => {
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
    x.fillStyle = ink;
    for (let i = 0; i < 6; i++) {
      x.fillRect(0, h * 0.55 + i * 40, w, 14);
    }
    x.font = `bold ${Math.round(w / 9)}px sans-serif`;
    x.textAlign = 'center';
    x.fillText(title, w / 2, h * 0.3);
  };

const BOOKS: BookCfg[] = [
  {
    id: 'tides',
    title: 'The Quiet Tides',
    author: 'M. Rowan',
    year: '2021',
    stars: 4,
    desc: 'A lighthouse keeper keeps a log of every ship that never arrives.',
    front: stripes('#1e3a8a', '#f59e0b', 'Quiet Tides'),
    chapters: ['Low water', 'The log', 'Fog'],
  },
  {
    id: 'orchard',
    title: 'Orchard of Clocks',
    author: 'J. Ellery',
    year: '2019',
    stars: 5,
    desc: 'In a town where trees keep time, one stops.',
    front: stripes('#14532d', '#fde68a', 'Orchard'),
  },
  {
    id: 'salt',
    title: 'Salt and Static',
    author: 'R. Okafor',
    year: '2023',
    stars: 3,
    desc: 'Two radio operators trade messages across a frozen strait.',
  },
  {
    id: 'paper',
    title: 'Paper Moons',
    author: 'D. Lindqvist',
    year: '2018',
    stars: 4,
    desc: 'A cartographer draws a sky that slowly comes true.',
  },
  {
    id: 'glass',
    title: 'The Glass Archive',
    author: 'S. Patel',
    year: '2022',
    stars: 5,
    desc: 'Every memory in the city is kept behind glass, until one cracks.',
  },
];

const meta: Meta<typeof BooksShowcase> = {
  title: 'Vengeance UI/BooksShowcase',
  component: BooksShowcase,
  tags: ['autodocs'],
  argTypes: {
    heroTitle: { control: 'text' },
    navTitle: { control: 'text' },
    showNav: { control: 'boolean' },
    showDetailPanel: { control: 'boolean' },
    showCarousel: { control: 'boolean' },
  },
  args: { books: BOOKS.slice(0, 3), heroTitle: 'Books', navTitle: 'Bestsellers', onBookSelect: fn() },
  decorators: [(Story) => <div className='h-[640px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof BooksShowcase>;

export const Default: Story = {};

export const Carousel: Story = { args: { books: BOOKS, heroTitle: 'Shelf' } };

export const Empty: Story = { args: { books: [] } };
