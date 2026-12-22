// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI TapReveal (MIT), unmodified.
// Upstream's own note: the hidden text is still in the page source, so never use it for secrets.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { TapReveal } from './tap-reveal';

const meta: Meta<typeof TapReveal> = {
  title: 'Vengeance UI/TapReveal',
  component: TapReveal,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    cellSize: { control: { type: 'range', min: 2, max: 24, step: 1 } },
    duration: { control: { type: 'range', min: 0, max: 2000, step: 50 } },
    shimmer: { control: 'boolean' },
    hideable: { control: 'boolean' },
  },
  args: {
    label: 'Tap to reveal',
    cellSize: 8,
    duration: 650,
    shimmer: true,
    hideable: true,
    className: 'w-80',
    children: (
      <div>
        <p className='font-semibold'>Spoiler</p>
        <p className='text-sm text-muted-foreground'>The butler did it, with the candlestick, in the library.</p>
      </div>
    ),
  },
};
export default meta;

type Story = StoryObj<typeof TapReveal>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Tap to reveal' }));
    await expect(canvasElement.querySelector('[data-state]')).toHaveAttribute('data-state', 'revealed');
  },
};

export const CoarseCells: Story = { args: { cellSize: 16, duration: 1200, label: 'Show answer' } };
