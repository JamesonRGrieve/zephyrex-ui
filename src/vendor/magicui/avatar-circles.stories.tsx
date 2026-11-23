// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI AvatarCircles (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AvatarCircles } from './avatar-circles';

const avatarUrls = [
  { imageUrl: 'https://avatars.githubusercontent.com/u/16860528', profileUrl: 'https://github.com/dillionverma' },
  { imageUrl: 'https://avatars.githubusercontent.com/u/20110627', profileUrl: 'https://github.com/tomonarifeehan' },
  { imageUrl: 'https://avatars.githubusercontent.com/u/106103625', profileUrl: 'https://github.com/BankkRoll' },
  { imageUrl: 'https://avatars.githubusercontent.com/u/59228569', profileUrl: 'https://github.com/safethecode' },
];

const meta: Meta<typeof AvatarCircles> = {
  title: 'Magic UI/AvatarCircles',
  component: AvatarCircles,
  tags: ['autodocs'],
  argTypes: {
    numPeople: { control: { type: 'range', min: 0, max: 999, step: 1 } },
    avatarUrls: { control: 'object' },
  },
  args: { numPeople: 99, avatarUrls },
};
export default meta;

type Story = StoryObj<typeof AvatarCircles>;

export const WithOverflow: Story = {
  render: (args) => <AvatarCircles {...args} />,
};

export const NoOverflow: Story = {
  args: { numPeople: 0 },
  render: WithOverflow.render,
};

export const Pair: Story = {
  args: { avatarUrls: avatarUrls.slice(0, 2), numPeople: 12 },
  render: WithOverflow.render,
};
