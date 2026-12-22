// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Dither (MIT), unmodified. Draws through WebGL2;
// without it the field shows a CSS dot screen.
import type { Meta, StoryObj } from '@storybook/react';
import { DITHER_PATTERNS, Dither } from './dither';

const meta: Meta<typeof Dither> = {
  title: 'Magic UI/Dither',
  component: Dither,
  tags: ['autodocs'],
  argTypes: {
    pattern: { control: 'select', options: [...DITHER_PATTERNS] },
    matrix: { control: 'select', options: [2, 4, 8] },
    dotSize: { control: { type: 'range', min: 1, max: 6, step: 1 } },
    intensity: { control: { type: 'range', min: 0, max: 2, step: 0.05 } },
    speed: { control: { type: 'range', min: 0, max: 3, step: 0.1 } },
    fps: { control: { type: 'range', min: 5, max: 60, step: 5 } },
    interactive: { control: 'boolean' },
  },
  args: { pattern: 'horizon', dotSize: 1, intensity: 0.75, speed: 1, fps: 30, interactive: false },
  decorators: [
    (Story) => (
      <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-lg border bg-background text-violet-500'>
        <span className='z-10 text-5xl font-bold text-foreground'>Dither</span>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Dither>;

export const Default: Story = {};

export const PalettePattern: Story = { args: { pattern: 'sunset' } };

export const Interactive: Story = { args: { pattern: 'aurora', interactive: true, colors: ['#0ea5e9', '#a855f7'] } };

export const AllPatterns: Story = {
  decorators: [(Story) => <Story />],
  // Only the shared props pass on: the args type also admits the `src` and `shader` sources.
  render: ({ colors, matrix, dotSize, intensity, speed, fps, interactive }) => (
    <div className='grid grid-cols-3 gap-4'>
      {DITHER_PATTERNS.map((pattern) => (
        <div key={pattern} className='relative h-40 overflow-hidden rounded-lg border text-violet-500'>
          <span className='absolute left-2 top-2 z-10 text-xs text-foreground'>{pattern}</span>
          <Dither
            pattern={pattern}
            colors={colors}
            matrix={matrix}
            dotSize={dotSize}
            intensity={intensity}
            speed={speed}
            fps={fps}
            interactive={interactive}
          />
        </div>
      ))}
    </div>
  ),
};
