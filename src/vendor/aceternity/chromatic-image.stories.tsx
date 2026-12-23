// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Chromatic Image (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ChromaticImage } from './chromatic-image';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof ChromaticImage> = {
  title: 'Aceternity/ChromaticImage',
  component: ChromaticImage,
  tags: ['autodocs'],
  args: { src: sampleImage(8, 'Chromatic'), alt: 'A colourful sample', className: 'h-[400px] w-[400px] rounded-2xl' },
};
export default meta;
type Story = StoryObj<typeof ChromaticImage>;

export const Default: Story = {};
export const Strong: Story = { args: { displacement: 0.4, chromaticShift: 0.05, tilt: 12, zoom: 1.2 } };
