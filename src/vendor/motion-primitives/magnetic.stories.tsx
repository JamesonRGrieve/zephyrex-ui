// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Magnetic (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Magnetic } from './magnetic';

const meta: Meta<typeof Magnetic> = {
  title: 'Motion Primitives/Magnetic',
  component: Magnetic,
  tags: ['autodocs'],
  argTypes: {
    intensity: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    range: { control: { type: 'range', min: 20, max: 300, step: 10 } },
    actionArea: { control: 'radio', options: ['self', 'parent', 'global'] },
    springOptions: { control: 'object' },
  },
  args: { intensity: 0.6, range: 100, actionArea: 'self' },
};
export default meta;

type Story = StoryObj<typeof Magnetic>;

export const Button: Story = {
  render: (args) => (
    <div className='flex h-40 items-center justify-center'>
      <Magnetic {...args}>
        <button type='button' className='rounded-full bg-primary px-6 py-3 text-primary-foreground'>
          Pull me
        </button>
      </Magnetic>
    </div>
  ),
};

export const ParentArea: Story = {
  args: { actionArea: 'parent', intensity: 0.4 },
  render: (args) => (
    <div className='flex h-40 w-72 items-center justify-center rounded-lg border border-border bg-muted'>
      <Magnetic {...args}>
        <span className='rounded-md bg-card px-4 py-2 text-foreground'>Hover the panel</span>
      </Magnetic>
    </div>
  ),
};
