// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy AnimatedPathText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import AnimatedPathText from './text-along-path';

const WAVE = 'M10,90 Q90,10 170,90 T330,90';

const meta: Meta<typeof AnimatedPathText> = {
  title: 'Fancy/TextAlongPath',
  component: AnimatedPathText,
  tags: ['autodocs'],
  argTypes: {
    showPath: { control: 'boolean' },
    duration: { control: { type: 'range', min: 2, max: 30, step: 1 } },
    textAnchor: { control: 'radio', options: ['start', 'middle', 'end'] },
  },
  args: { path: WAVE, text: 'Text that travels along a path •', viewBox: '0 0 340 120', duration: 8, showPath: true, textClassName: 'text-sm fill-foreground', pathClassName: 'stroke-muted-foreground' },
  decorators: [(Story) => <div className='w-96 text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof AnimatedPathText>;

export const Auto: Story = {};
export const HiddenPath: Story = { args: { showPath: false } };
