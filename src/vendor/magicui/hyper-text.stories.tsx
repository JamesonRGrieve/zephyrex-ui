// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI HyperText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HyperText } from './hyper-text';

const meta: Meta<typeof HyperText> = {
  title: 'Magic UI/HyperText',
  component: HyperText,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    duration: { control: { type: 'range', min: 200, max: 3000, step: 100 } },
    delay: { control: { type: 'range', min: 0, max: 2000, step: 100 } },
    as: { control: 'select', options: ['div', 'h1', 'h2', 'h3', 'p', 'span'] },
    startOnView: { control: 'boolean' },
    animateOnHover: { control: 'boolean' },
  },
  args: { children: 'Hover Me', duration: 800, delay: 0, as: 'div', startOnView: false, animateOnHover: true },
};
export default meta;

type Story = StoryObj<typeof HyperText>;

export const Default: Story = {
  render: (args) => <HyperText {...args} className='text-4xl font-bold text-foreground' />,
};

export const AsHeading: Story = {
  args: { as: 'h1', children: 'zephyrex' },
  render: Default.render,
};

export const Numbers: Story = {
  args: { children: '1234567890', characterSet: '0123456789'.split('') },
  render: Default.render,
};
