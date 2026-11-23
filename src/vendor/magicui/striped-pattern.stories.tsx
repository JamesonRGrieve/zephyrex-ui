// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI StripedPattern (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { StripedPattern } from './striped-pattern';

const meta: Meta<typeof StripedPattern> = {
  title: 'Magic UI/StripedPattern',
  component: StripedPattern,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'radio', options: ['left', 'right'] },
    width: { control: { type: 'range', min: 4, max: 40, step: 1 } },
    height: { control: { type: 'range', min: 4, max: 40, step: 1 } },
  },
  args: { direction: 'left', width: 10, height: 10 },
  decorators: [
    (Story) => (
      <div className='relative h-64 w-full overflow-hidden rounded-lg border text-muted-foreground'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof StripedPattern>;

export const Default: Story = {};

export const RightWide: Story = { args: { direction: 'right', width: 24, height: 24 } };
