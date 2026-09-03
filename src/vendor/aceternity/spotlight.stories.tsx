// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Spotlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Spotlight } from './spotlight';

const meta: Meta<typeof Spotlight> = {
  title: 'Aceternity UI/Spotlight',
  component: Spotlight,
  tags: ['autodocs'],
  argTypes: {
    fill: { control: 'color' },
    className: { control: 'text' },
  },
  args: { fill: 'white' },
};
export default meta;

type Story = StoryObj<typeof Spotlight>;

export const OnDarkPanel: Story = {
  render: (args) => (
    <div className='relative flex h-80 w-full overflow-hidden rounded-xl bg-black/[0.96]'>
      <Spotlight {...args} className='-top-40 left-0 md:-top-20 md:left-60' />
      <div className='relative z-10 m-auto text-2xl font-bold text-white'>Spotlight</div>
    </div>
  ),
};

export const Tinted: Story = {
  args: { fill: 'var(--color-primary)' },
  render: OnDarkPanel.render,
};
