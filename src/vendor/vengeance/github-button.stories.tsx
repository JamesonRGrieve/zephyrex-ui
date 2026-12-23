// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI GithubButton (MIT), unmodified. Its link and
// colours are fixed upstream; hover it to speed up the liquid fill.
import type { Meta, StoryObj } from '@storybook/react';
import { GithubButton } from './github-button';

const meta: Meta<typeof GithubButton> = {
  title: 'Vengeance UI/GithubButton',
  component: GithubButton,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='p-10'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof GithubButton>;

export const Default: Story = {};

export const OnDark: Story = {
  decorators: [
    (Story) => (
      <div className='dark bg-black p-10'>
        <Story />
      </div>
    ),
  ],
};
