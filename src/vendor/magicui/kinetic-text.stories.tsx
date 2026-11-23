// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI KineticText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { KineticText } from './kinetic-text';

const meta: Meta<typeof KineticText> = {
  title: 'Magic UI/KineticText',
  component: KineticText,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
    as: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'] },
  },
  args: { text: 'Kinetic', as: 'h1' },
};
export default meta;

type Story = StoryObj<typeof KineticText>;

export const Default: Story = {
  render: (args) => <KineticText {...args} className='text-6xl text-foreground' />,
};

export const AsParagraph: Story = {
  args: { as: 'p', text: 'hover each letter' },
  render: Default.render,
};
