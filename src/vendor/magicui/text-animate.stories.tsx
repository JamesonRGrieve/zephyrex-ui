// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI TextAnimate (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextAnimate } from './text-animate';

const meta: Meta<typeof TextAnimate> = {
  title: 'Magic UI/TextAnimate',
  component: TextAnimate,
  tags: ['autodocs'],
  argTypes: {
    by: { control: 'radio', options: ['text', 'word', 'character', 'line'] },
    animation: {
      control: 'select',
      options: [
        'fadeIn',
        'blurIn',
        'blurInUp',
        'blurInDown',
        'slideUp',
        'slideDown',
        'slideLeft',
        'slideRight',
        'scaleUp',
        'scaleDown',
      ],
    },
    duration: { control: { type: 'range', min: 0.1, max: 3, step: 0.1 } },
    delay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    startOnView: { control: 'boolean' },
    once: { control: 'boolean' },
    accessible: { control: 'boolean' },
  },
  args: {
    children: 'Animate this sentence word by word',
    by: 'word',
    animation: 'fadeIn',
    duration: 0.3,
    delay: 0,
    startOnView: true,
    once: false,
    accessible: true,
    className: 'text-3xl font-semibold text-foreground',
  },
};
export default meta;

type Story = StoryObj<typeof TextAnimate>;

export const Default: Story = {};

export const ByCharacterBlur: Story = { args: { by: 'character', animation: 'blurInUp', children: 'Blur in' } };

export const ByLine: Story = { args: { by: 'line', animation: 'slideLeft', children: 'First line\nSecond line\nThird line' } };
