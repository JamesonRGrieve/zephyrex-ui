// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AnimatedList (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedList } from './animated-list';

const meta: Meta<typeof AnimatedList> = {
  title: 'Magic UI/AnimatedList',
  component: AnimatedList,
  tags: ['autodocs'],
  argTypes: {
    delay: { control: { type: 'range', min: 200, max: 3000, step: 100 } },
  },
  args: { delay: 800 },
};
export default meta;

type Story = StoryObj<typeof AnimatedList>;

const notifications = [
  { title: 'Deploy succeeded', body: 'zephyrex-ui shipped to prod' },
  { title: 'New star', body: 'Someone starred the repo' },
  { title: 'CI green', body: 'All ratchets passed' },
  { title: 'Payment received', body: 'Invoice #1024 settled' },
];

const Card = ({ title, body }: { title: string; body: string }) => (
  <div className='w-72 rounded-xl bg-muted p-4 text-foreground shadow'>
    <p className='font-semibold'>{title}</p>
    <p className='text-sm text-muted-foreground'>{body}</p>
  </div>
);

export const Notifications: Story = {
  render: (args) => (
    <AnimatedList {...args}>
      {notifications.map((n) => (
        <Card key={n.title} {...n} />
      ))}
    </AnimatedList>
  ),
};

export const Fast: Story = {
  args: { delay: 300 },
  render: Notifications.render,
};
