// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ImageTrail (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ImageTrail, { ImageTrailItem } from './image-trail';

const COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981'];

const meta: Meta<typeof ImageTrail> = {
  title: 'Fancy/ImageTrail',
  component: ImageTrail,
  tags: ['autodocs'],
  argTypes: { threshold: { control: { type: 'range', min: 10, max: 300, step: 10 } }, intensity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } } },
  args: { threshold: 80, intensity: 0.3 },
  render: (args) => (
    <div className='relative h-72 w-full overflow-hidden rounded-lg border'>
      <ImageTrail {...args}>
        {COLORS.map((c) => (
          <ImageTrailItem key={c}>
            <div className='size-20 rounded-lg' style={{ background: c }} />
          </ImageTrailItem>
        ))}
      </ImageTrail>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof ImageTrail>;

export const Default: Story = {};
