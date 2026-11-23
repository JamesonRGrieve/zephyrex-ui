// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ElasticLine (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ElasticLine from './elastic-line';

const meta: Meta<typeof ElasticLine> = {
  title: 'Fancy/ElasticLine',
  component: ElasticLine,
  tags: ['autodocs'],
  argTypes: {
    isVertical: { control: 'boolean' },
    strokeWidth: { control: { type: 'range', min: 1, max: 10, step: 1 } },
    grabThreshold: { control: { type: 'range', min: 1, max: 40, step: 1 } },
  },
  args: { isVertical: false, strokeWidth: 2, grabThreshold: 10, releaseThreshold: 100, className: 'stroke-foreground' },
  decorators: [(Story) => <div className='h-48 w-full'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ElasticLine>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { isVertical: true } };
