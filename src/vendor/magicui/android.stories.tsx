// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Android (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Android } from './android';

const meta: Meta<typeof Android> = {
  title: 'Magic UI/Android',
  component: Android,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 200, max: 600, step: 1 } },
    height: { control: { type: 'range', min: 400, max: 1200, step: 1 } },
    src: { control: 'text' },
    videoSrc: { control: 'text' },
  },
  args: { width: 433, height: 882 },
};
export default meta;

type Story = StoryObj<typeof Android>;

export const Frame: Story = {
  render: (args) => <Android {...args} className='text-foreground' />,
};

export const WithScreenshot: Story = {
  args: { src: 'https://placehold.co/360x800/6d28d9/ffffff?text=zephyrex' },
  render: Frame.render,
};

export const Compact: Story = {
  args: { width: 260, height: 530 },
  render: Frame.render,
};
