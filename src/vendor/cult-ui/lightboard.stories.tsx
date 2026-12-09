// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI LightBoard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LightBoard } from './lightboard';

const meta: Meta<typeof LightBoard> = {
  title: 'Cult UI/LightBoard',
  component: LightBoard,
  tags: ['autodocs'],
  args: { text: 'Zephyrex UI', rows: 15, lightSize: 4, gap: 1 },
  decorators: [
    (Story) => (
      <div className='w-[480px] rounded-xl bg-zinc-950 p-4'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof LightBoard>;

export const Scrolling: Story = {};

export const Drawable: Story = { args: { text: 'Draw on me', disableDrawing: false } };

export const CustomColors: Story = {
  args: {
    text: 'Brand',
    colors: { background: 'rgba(40, 20, 60, 0.4)', textDim: 'rgba(167, 139, 250, 0.5)', textBright: 'rgba(237, 233, 254, 0.95)', drawLine: 'rgba(196, 181, 253, 0.8)' },
  },
};
