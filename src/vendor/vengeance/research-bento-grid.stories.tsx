// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ResearchBentoGrid (MIT), unmodified. Brand icons
// come from react-icons Simple Icons (CC0); the marks themselves are their owners' trademarks.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ResearchBentoGrid } from './research-bento-grid';

const meta: Meta<typeof ResearchBentoGrid> = {
  title: 'Vengeance UI/ResearchBentoGrid',
  component: ResearchBentoGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className='h-[720px] w-full'>
        <Story />
      </div>
    ),
  ],
  args: { autoPlay: true, onPausedChange: fn(), onSelectedBrandChange: fn() },
};
export default meta;

type Story = StoryObj<typeof ResearchBentoGrid>;

export const Default: Story = {};

export const Still: Story = { args: { autoPlay: false } };

export const Paused: Story = { args: { autoPlay: false, defaultPaused: true } };

export const TogglePause: Story = {
  args: { autoPlay: false },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }));
    await expect(args.onPausedChange).toHaveBeenCalledWith(true);
  },
};
