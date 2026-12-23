// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CyberGlitchText (MIT), unmodified. Hover to glitch.
import type { Meta, StoryObj } from '@storybook/react';
import { CyberGlitchText } from './cyber-glitch-text';

const meta: Meta<typeof CyberGlitchText> = {
  title: 'Vengeance UI/CyberGlitchText',
  component: CyberGlitchText,
  tags: ['autodocs'],
  argTypes: { scrambleDuration: { control: { type: 'range', min: 10, max: 200, step: 10 } } },
  args: { text: 'SYSTEM BREACH DETECTED', scrambleOnMount: true, scrambleDuration: 40, className: 'font-mono text-4xl font-bold' },
};
export default meta;

type Story = StoryObj<typeof CyberGlitchText>;

export const Default: Story = {};

export const Slow: Story = { args: { scrambleDuration: 120 } };

export const HoverOnly: Story = { args: { scrambleOnMount: false, text: 'hover me' } };
