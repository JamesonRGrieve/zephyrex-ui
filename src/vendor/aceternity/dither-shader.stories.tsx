// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Dither Shader (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DitherShader } from './dither-shader';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof DitherShader> = {
  title: 'Aceternity/DitherShader',
  component: DitherShader,
  tags: ['autodocs'],
  args: { src: sampleImage(5, 'Dither'), className: 'h-[400px] w-[400px]' },
};
export default meta;
type Story = StoryObj<typeof DitherShader>;

export const Bayer: Story = {};
export const HalftoneDuotone: Story = { args: { ditherMode: 'halftone', colorMode: 'duotone', primaryColor: '#1e1b4b', secondaryColor: '#c4b5fd' } };
export const AnimatedNoise: Story = { args: { ditherMode: 'noise', colorMode: 'grayscale', animated: true, animationSpeed: 0.05 } };
