// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI InteractiveHoverButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InteractiveHoverButton } from './interactive-hover-button';

const meta: Meta<typeof InteractiveHoverButton> = {
  title: 'Magic UI/InteractiveHoverButton',
  component: InteractiveHoverButton,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Get Started' },
};
export default meta;

type Story = StoryObj<typeof InteractiveHoverButton>;

export const Default: Story = {
  render: (args) => <InteractiveHoverButton {...args} />,
};

export const Wide: Story = {
  args: { children: 'Subscribe to the newsletter' },
  render: (args) => <InteractiveHoverButton {...args} className='w-64' />,
};
