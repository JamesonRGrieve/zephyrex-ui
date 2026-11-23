// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI HoverBorderGradient (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HoverBorderGradient } from './hover-border-gradient';

const meta: Meta<typeof HoverBorderGradient> = {
  title: 'Aceternity/HoverBorderGradient',
  component: HoverBorderGradient,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof HoverBorderGradient>;

export const Default: Story = {
  render: () => (
    <HoverBorderGradient containerClassName='rounded-full'>Aceternity UI</HoverBorderGradient>
  ),
};
