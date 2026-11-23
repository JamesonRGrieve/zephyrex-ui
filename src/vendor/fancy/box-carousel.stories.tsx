// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy BoxCarousel (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import BoxCarousel from './box-carousel';

const tile = (color: string): string =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='${color}'/></svg>`);

const ITEMS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'].map((c, i) => ({ id: String(i + 1), type: 'image' as const, src: tile(c), alt: `Tile ${i + 1}` }));

const meta: Meta<typeof BoxCarousel> = {
  title: 'Fancy/BoxCarousel',
  component: BoxCarousel,
  tags: ['autodocs'],
  argTypes: { direction: { control: 'radio', options: ['top', 'bottom', 'left', 'right'] }, autoPlay: { control: 'boolean' }, debug: { control: 'boolean' } },
  args: { items: ITEMS, width: 200, height: 200, direction: 'left', autoPlay: false },
  decorators: [(Story) => <div className='flex h-80 items-center justify-center'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof BoxCarousel>;

export const Default: Story = {};
export const AutoPlayTop: Story = { args: { direction: 'top', autoPlay: true } };
