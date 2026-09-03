// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GradientHeading (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GradientHeading } from './gradient-heading';

const meta: Meta<typeof GradientHeading> = {
  title: 'Cult UI/GradientHeading',
  component: GradientHeading,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'pink', 'light', 'secondary'] },
    size: { control: 'select', options: ['xxs', 'xs', 'sm', 'md', 'default', 'lg', 'xl', 'xxl', 'xxxl'] },
    weight: { control: 'select', options: ['thin', 'base', 'default', 'semi', 'bold', 'black'] },
  },
  args: { variant: 'default', size: 'xl', weight: 'bold', children: 'Gradient Heading' },
};
export default meta;

type Story = StoryObj<typeof GradientHeading>;

export const Default: Story = {};

export const Pink: Story = {
  args: { variant: 'pink', size: 'xxl' },
};
