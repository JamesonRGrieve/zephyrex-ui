// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Globe (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Globe } from './globe';

const meta: Meta<typeof Globe> = {
  title: 'Magic UI/Globe',
  component: Globe,
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof Globe>;

export const Default: Story = {
  render: (args) => (
    <div className='relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl bg-background'>
      <Globe {...args} />
    </div>
  ),
};
