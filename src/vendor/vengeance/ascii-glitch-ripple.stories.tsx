// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AsciiGlitchRipple (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AsciiGlitchRipple } from './ascii-glitch-ripple';

const meta: Meta<typeof AsciiGlitchRipple> = {
  title: 'Vengeance UI/AsciiGlitchRipple',
  component: AsciiGlitchRipple,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    dur: { control: { type: 'range', min: 200, max: 3000, step: 100 } },
    spread: { control: { type: 'range', min: 0.2, max: 3, step: 0.1 } },
    preserveSpaces: { control: 'boolean' },
  },
  args: { children: 'Hover over this text', href: '#', dur: 1000, spread: 1, preserveSpaces: true },
  decorators: [(Story) => <div className='p-12 font-mono text-2xl'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof AsciiGlitchRipple>;

export const Default: Story = {};

export const BlockChars: Story = { args: { chars: '░▒▓█', spread: 0.6 } };
