// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Webcam Pixel Grid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import WebcamPixelGrid from './webcam-pixel-grid';

const meta: Meta<typeof WebcamPixelGrid> = {
  title: 'Aceternity/WebcamPixelGrid',
  component: WebcamPixelGrid,
  tags: ['autodocs'],
  render: (args) => (
    <div className='relative h-[480px] w-full overflow-hidden'>
      <WebcamPixelGrid {...args} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof WebcamPixelGrid>;

export const Webcam: Story = {};
export const Monochrome: Story = { args: { colorMode: 'monochrome', monochromeColor: '#a855f7', gridCols: 48, gridRows: 36, maxElevation: 25 } };
