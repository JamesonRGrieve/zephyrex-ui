// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Pixelated Canvas (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { PixelatedCanvas } from './pixelated-canvas';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof PixelatedCanvas> = {
  title: 'Aceternity/PixelatedCanvas',
  component: PixelatedCanvas,
  tags: ['autodocs'],
  args: { src: sampleImage(6, 'Pixels'), width: 400, height: 500, className: 'rounded-xl' },
};
export default meta;
type Story = StoryObj<typeof PixelatedCanvas>;

export const Interactive: Story = {};
export const CirclesGrayscale: Story = { args: { shape: 'circle', grayscale: true, cellSize: 6, distortionMode: 'repel' } };
export const Still: Story = { args: { interactive: false, tintColor: '#a855f7', tintStrength: 0.5 } };
