// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Motion Primitives AnimatedNumber (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedNumber } from './animated-number';

const meta: Meta<typeof AnimatedNumber> = {
  title: 'Motion Primitives/AnimatedNumber',
  component: AnimatedNumber,
  tags: ['autodocs'],
  args: { value: 1200 },
  argTypes: { value: { control: 'number' } },
};
export default meta;

type Story = StoryObj<typeof AnimatedNumber>;

export const Default: Story = {};
export const Large: Story = { args: { value: 48200, className: 'text-4xl font-bold' } };
