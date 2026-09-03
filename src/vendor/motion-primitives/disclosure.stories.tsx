// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives Disclosure (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Disclosure, DisclosureContent, DisclosureTrigger } from './disclosure';

const meta: Meta<typeof Disclosure> = {
  title: 'Motion Primitives/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean' },
    className: { control: 'text' },
    variants: { control: 'object' },
    transition: { control: 'object' },
    onOpenChange: { action: 'openChange' },
  },
  args: { open: false, className: 'w-72 rounded-lg border border-border bg-card' },
};
export default meta;

type Story = StoryObj<typeof Disclosure>;

export const Basic: Story = {
  render: (args) => (
    <Disclosure {...args}>
      <DisclosureTrigger>
        <button type='button' className='w-full px-4 py-3 text-left font-medium text-foreground'>
          Show details
        </button>
      </DisclosureTrigger>
      <DisclosureContent>
        <div className='px-4 pb-4 text-sm text-muted-foreground'>
          Hidden content revealed with a height + opacity transition.
        </div>
      </DisclosureContent>
    </Disclosure>
  ),
};

export const OpenInitially: Story = {
  args: { open: true },
  render: (args) => (
    <Disclosure {...args}>
      <DisclosureTrigger>
        <button type='button' className='w-full px-4 py-3 text-left font-medium text-foreground'>
          Collapse me
        </button>
      </DisclosureTrigger>
      <DisclosureContent>
        <div className='px-4 pb-4 text-sm text-muted-foreground'>Starts expanded.</div>
      </DisclosureContent>
    </Disclosure>
  ),
};
