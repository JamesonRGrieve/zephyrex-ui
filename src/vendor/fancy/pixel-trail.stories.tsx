// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy PixelTrail (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import PixelTrail from './pixel-trail';

const meta: Meta<typeof PixelTrail> = {
  title: 'Fancy/PixelTrail',
  component: PixelTrail,
  tags: ['autodocs'],
  argTypes: {
    pixelSize: { control: { type: 'range', min: 8, max: 64, step: 4 } },
    fadeDuration: { control: { type: 'range', min: 0, max: 2000, step: 50 } },
    delay: { control: { type: 'range', min: 0, max: 2000, step: 50 } },
  },
  args: { pixelSize: 24, fadeDuration: 500, delay: 0, pixelClassName: 'bg-primary' },
  decorators: [(Story) => <div className='relative h-72 w-full overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof PixelTrail>;

export const Default: Story = {};
export const Large: Story = { args: { pixelSize: 48, fadeDuration: 1200 } };
