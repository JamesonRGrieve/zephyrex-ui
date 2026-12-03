// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI ASCII Art (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { AsciiArt, AsciiArtStatic } from './ascii-art';

const meta: Meta<typeof AsciiArt> = {
  title: 'Aceternity/AsciiArt',
  component: AsciiArt,
  tags: ['autodocs'],
  args: { src: sampleImage(4, 'ASCII'), resolution: 80, className: 'h-[400px] w-[400px]' },
};
export default meta;
type Story = StoryObj<typeof AsciiArt>;

export const Fade: Story = {};
export const MatrixColored: Story = { args: { animationStyle: 'matrix', colored: true, charset: 'binary' } };
export const Typewriter: Story = { args: { animationStyle: 'typewriter', charset: 'blocks', color: '#22c55e', backgroundColor: '#000' } };
export const Static: Story = { render: (args) => <AsciiArtStatic src={args.src} className={args.className} charset='braille' /> };
