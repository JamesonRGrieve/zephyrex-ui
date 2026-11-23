// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI MorphingText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MorphingText } from './morphing-text';

const meta: Meta<typeof MorphingText> = {
  title: 'Magic UI/MorphingText',
  component: MorphingText,
  tags: ['autodocs'],
  argTypes: { texts: { control: 'object' }, className: { control: 'text' } },
  args: { texts: ['Hello', 'Morphing', 'Text'] },
};
export default meta;

type Story = StoryObj<typeof MorphingText>;

export const Default: Story = {};

export const Small: Story = { args: { className: 'text-4xl md:h-16 lg:text-5xl' } };
