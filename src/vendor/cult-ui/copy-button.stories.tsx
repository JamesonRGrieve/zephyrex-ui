// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CopyButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CopyButton } from './copy-button';

const meta: Meta<typeof CopyButton> = {
  title: 'Cult UI/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  argTypes: { layout: { control: 'radio', options: ['inline', 'overlay'] } },
  args: { value: 'pnpm add @zephyrex/ui' },
};
export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Inline: Story = {
  render: (args) => (
    <div className='flex items-center gap-2 font-mono text-sm'>
      {args.value}
      <CopyButton {...args} />
    </div>
  ),
};
export const Overlay: Story = {
  args: { layout: 'overlay' },
  render: (args) => (
    <pre className='relative w-96 rounded-lg bg-neutral-900 p-4 text-neutral-100'>
      <code>{args.value}</code>
      <CopyButton {...args} />
    </pre>
  ),
};
