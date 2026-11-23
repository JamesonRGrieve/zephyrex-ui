// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy AnimatedGradient (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import AnimatedGradient from './animated-gradient-with-svg';

const meta: Meta<typeof AnimatedGradient> = {
  title: 'Fancy/AnimatedGradient',
  component: AnimatedGradient,
  tags: ['autodocs'],
  argTypes: { blur: { control: 'radio', options: ['light', 'medium', 'heavy'] }, speed: { control: { type: 'range', min: 1, max: 20, step: 1 } } },
  args: { colors: ['#7c3aed', '#ec4899', '#f59e0b'], speed: 5, blur: 'medium' },
  decorators: [(Story) => <div className='relative h-72 w-full overflow-hidden rounded-lg border bg-background text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof AnimatedGradient>;

export const Default: Story = {};
export const Heavy: Story = { args: { blur: 'heavy', speed: 10 } };
