// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives AnimatedBackground (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedBackground } from './animated-background';

const meta: Meta<typeof AnimatedBackground> = {
  title: 'Motion Primitives/AnimatedBackground',
  component: AnimatedBackground,
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text' },
    defaultValue: { control: 'text' },
    enableHover: { control: 'boolean' },
    transition: { control: 'object' },
    onValueChange: { action: 'valueChange' },
  },
  args: {
    className: 'rounded-lg bg-muted',
    enableHover: false,
  },
};
export default meta;

type Story = StoryObj<typeof AnimatedBackground>;

const tabs = ['Overview', 'Features', 'Pricing'];

export const Tabs: Story = {
  render: (args) => (
    <div className='flex gap-1 rounded-lg bg-card p-1'>
      <AnimatedBackground {...args}>
        {tabs.map((tab) => (
          <button
            key={tab}
            data-id={tab}
            type='button'
            className='px-4 py-2 text-sm text-foreground data-[checked=true]:text-primary'
          >
            {tab}
          </button>
        ))}
      </AnimatedBackground>
    </div>
  ),
};

export const HoverActivated: Story = {
  args: { enableHover: true, defaultValue: 'Overview' },
  render: (args) => (
    <div className='flex flex-col gap-1'>
      <AnimatedBackground {...args}>
        {tabs.map((tab) => (
          <div key={tab} data-id={tab} className='cursor-pointer rounded-md px-4 py-2 text-foreground'>
            {tab}
          </div>
        ))}
      </AnimatedBackground>
    </div>
  ),
};
