// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ComicText (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ComicText } from './comic-text';

const meta: Meta<typeof ComicText> = {
  title: 'Magic UI/ComicText',
  component: ComicText,
  tags: ['autodocs'],
  argTypes: {
    fontSize: { control: { type: 'range', min: 1, max: 12, step: 0.5 } },
    children: { control: 'text' },
  },
  args: { fontSize: 5, children: 'POW!' },
};
export default meta;

type Story = StoryObj<typeof ComicText>;

export const Default: Story = {
  render: (args) => <ComicText {...args} />,
};

export const Large: Story = {
  args: { fontSize: 8, children: 'BOOM' },
  render: Default.render,
};
