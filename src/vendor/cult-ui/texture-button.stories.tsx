// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI TextureButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextureButton } from './texture-button';

const meta: Meta<typeof TextureButton> = {
  title: 'Cult UI/TextureButton',
  component: TextureButton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'accent', 'destructive', 'minimal', 'icon'] },
    size: { control: 'radio', options: ['sm', 'default', 'lg', 'icon'] },
  },
  args: { variant: 'primary', size: 'default', children: 'Textured' },
};
export default meta;

type Story = StoryObj<typeof TextureButton>;

export const Primary: Story = {};

export const Accent: Story = {
  args: { variant: 'accent' },
};

export const Destructive: Story = {
  args: { variant: 'destructive' },
};
