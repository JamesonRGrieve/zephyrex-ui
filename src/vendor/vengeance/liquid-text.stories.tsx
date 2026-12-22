// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LiquidText (MIT), unmodified. Renders with three.js;
// move the pointer across the text to push the surface.
import type { Meta, StoryObj } from '@storybook/react';
import { LiquidText } from './liquid-text';

const meta: Meta<typeof LiquidText> = {
  title: 'Vengeance UI/LiquidText',
  component: LiquidText,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
    fontSize: { control: { type: 'range', min: 80, max: 400, step: 10 } },
    font: { control: 'text' },
    color: { control: 'color' },
    lightColor: { control: 'color' },
    darkColor: { control: 'color' },
  },
  args: { text: 'Liquid Text', fontSize: 200 },
};
export default meta;

type Story = StoryObj<typeof LiquidText>;

export const Default: Story = {};

export const FixedColour: Story = { args: { text: 'Zephyrex', color: '#7c3aed', className: 'h-[420px]' } };
