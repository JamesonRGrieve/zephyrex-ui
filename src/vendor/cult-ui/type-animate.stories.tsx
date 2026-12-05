// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AnimatedContainer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedContainer } from './type-animate';

const meta: Meta<typeof AnimatedContainer> = {
  title: 'Cult UI/TypeAnimate',
  component: AnimatedContainer,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof AnimatedContainer>;

export const Default: Story = {};
