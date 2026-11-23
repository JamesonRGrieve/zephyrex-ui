// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI IconCloud (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { IconCloud } from './icon-cloud';

const meta: Meta<typeof IconCloud> = {
  title: 'Magic UI/IconCloud',
  component: IconCloud,
  tags: ['autodocs'],
  argTypes: {
    showControl: { control: 'boolean' },
  },
  args: { showControl: true },
};
export default meta;

type Story = StoryObj<typeof IconCloud>;

export const NumberedSpheres: Story = {
  render: (args) => (
    <div className='flex w-full items-center justify-center'>
      <IconCloud {...args} />
    </div>
  ),
};

export const FromImages: Story = {
  render: (args) => (
    <div className='flex w-full items-center justify-center'>
      <IconCloud
        {...args}
        images={[
          'https://cdn.simpleicons.org/react',
          'https://cdn.simpleicons.org/typescript',
          'https://cdn.simpleicons.org/tailwindcss',
          'https://cdn.simpleicons.org/vite',
        ]}
      />
    </div>
  ),
};
