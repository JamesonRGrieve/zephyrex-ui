// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedSubscribeButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedSubscribeButton } from './animated-subscribe-button';

const meta: Meta<typeof AnimatedSubscribeButton> = {
  title: 'Magic UI/AnimatedSubscribeButton',
  component: AnimatedSubscribeButton,
  tags: ['autodocs'],
  argTypes: {
    subscribeStatus: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof AnimatedSubscribeButton>;

export const Uncontrolled: Story = {
  render: (args) => (
    <AnimatedSubscribeButton {...args}>
      <span>Subscribe</span>
      <span>Subscribed</span>
    </AnimatedSubscribeButton>
  ),
};

export const StartsSubscribed: Story = {
  args: { subscribeStatus: true },
  render: Uncontrolled.render,
};

export const CustomLabels: Story = {
  render: () => (
    <AnimatedSubscribeButton className='bg-secondary text-secondary-foreground'>
      <span>Follow</span>
      <span>Following ✓</span>
    </AnimatedSubscribeButton>
  ),
};
