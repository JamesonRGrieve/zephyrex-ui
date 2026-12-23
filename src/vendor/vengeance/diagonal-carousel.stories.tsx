// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI DiagonalCarousel (MIT), unmodified. Focus the
// carousel and use the arrow keys, or the controls underneath.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { DiagonalCarousel } from './diagonal-carousel';

const slide = (fill: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260"><rect width="260" height="260" fill="${fill}"/><text x="130" y="146" font-size="36" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`,
  )}`;

const meta: Meta<typeof DiagonalCarousel> = {
  title: 'Vengeance UI/DiagonalCarousel',
  component: DiagonalCarousel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className='h-[640px] w-full'>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    rotationStep: { control: { type: 'range', min: 0, max: 60, step: 5 } },
    verticalStep: { control: { type: 'range', min: 0, max: 240, step: 10 } },
    inactiveScale: { control: { type: 'range', min: 0.35, max: 1, step: 0.05 } },
  },
  args: {
    items: [
      { src: slide('#7c3aed', 'Alps'), title: 'Alps' },
      { src: slide('#0ea5e9', 'Bay'), title: 'Bay' },
      { src: slide('#f97316', 'Canyon'), title: 'Canyon' },
      { src: slide('#10b981', 'Delta'), title: 'Delta' },
      { src: slide('#e11d48', 'Estuary'), title: 'Estuary' },
    ],
    defaultActiveIndex: 2,
    loop: false,
    rotationStep: 30,
    verticalStep: 120,
    inactiveScale: 0.6,
    onActiveIndexChange: fn(),
  },
};
export default meta;

type Story = StoryObj<typeof DiagonalCarousel>;

export const Default: Story = {};

export const Looping: Story = { args: { loop: true } };

export const Flat: Story = { args: { rotationStep: 0, verticalStep: 0 } };

export const Next: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Show next slide' }));
    await expect(args.onActiveIndexChange).toHaveBeenCalledWith(3);
  },
};
