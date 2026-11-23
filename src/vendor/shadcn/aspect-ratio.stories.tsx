// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui AspectRatio (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from './aspect-ratio';

const meta: Meta<typeof AspectRatio> = {
  title: 'shadcn/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  argTypes: { ratio: { control: { type: 'range', min: 0.5, max: 3, step: 0.05 } } },
  args: { ratio: 16 / 9 },
  render: (args) => (
    <div className='w-96'>
      <AspectRatio {...args} className='rounded-md bg-muted'>
        <div className='flex size-full items-center justify-center text-muted-foreground'>{args.ratio?.toFixed(2)}</div>
      </AspectRatio>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof AspectRatio>;

export const Widescreen: Story = {};
export const Square: Story = { args: { ratio: 1 } };
