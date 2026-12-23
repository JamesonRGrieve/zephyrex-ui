// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI GooeySearch (MIT), unmodified. Click the pill,
// then type: matches drip out of it through an SVG goo filter.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { GooeySearch } from './gooey-search';

const components = ['Accordion', 'Alert', 'Avatar', 'Badge', 'Button', 'Card', 'Carousel', 'Dialog', 'Drawer', 'Tooltip'];

const meta: Meta<typeof GooeySearch> = {
  title: 'Vengeance UI/GooeySearch',
  component: GooeySearch,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='flex min-h-96 items-start justify-center pt-16'>
        <Story />
      </div>
    ),
  ],
  args: { items: components, placeholder: 'Type to search...', buttonLabel: 'Search', debounceMs: 500, maxResults: 5, onSelect: fn() },
};
export default meta;

type Story = StoryObj<typeof GooeySearch>;

export const Default: Story = {};

export const RemoteSource: Story = {
  args: {
    onSearch: async (query: string) => {
      await new Promise((resolve) => {
        setTimeout(resolve, 600);
      });
      return [`${query} in docs`, `${query} in components`, `${query} in blocks`];
    },
  },
};

export const Typed: Story = {
  args: { debounceMs: 100 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open search' }));
    await userEvent.type(canvas.getByRole('textbox', { name: 'Search input' }), 'ca');
    await expect(await canvas.findByRole('option', { name: 'Card' })).toBeInTheDocument();
  },
};
