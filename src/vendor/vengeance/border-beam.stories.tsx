// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI BorderBeam (MIT), unmodified.
// Its keyframes are a styled-jsx block, which renders as a plain <style> here.
import type { Meta, StoryObj } from '@storybook/react';
import { BorderBeam } from './border-beam';

const meta: Meta<typeof BorderBeam> = {
  title: 'Vengeance UI/BorderBeam',
  component: BorderBeam,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 20, max: 400, step: 10 } },
    duration: { control: { type: 'range', min: 1, max: 30, step: 1 } },
    borderWidth: { control: { type: 'range', min: 0.5, max: 6, step: 0.5 } },
    colorFrom: { control: 'color' },
    colorTo: { control: 'color' },
  },
  args: { size: 200, duration: 15, borderWidth: 1.5, colorFrom: '#ffaa40', colorTo: '#9c40ff' },
  render: (args) => (
    <div className='relative flex h-48 w-80 items-center justify-center rounded-xl border bg-background'>
      <span className='text-muted-foreground'>Card content</span>
      <BorderBeam {...args} />
    </div>
  ),
};
export default meta;

type Story = StoryObj<typeof BorderBeam>;

export const Default: Story = {};

export const Fast: Story = { args: { duration: 4, size: 80 } };
