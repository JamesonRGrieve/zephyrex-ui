// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI KineticTextLoader (MIT), unmodified.
// Upstream's inline stylesheet @imports Roboto from Google Fonts at render time.
import type { Meta, StoryObj } from '@storybook/react';
import { KineticTextLoader } from './kinetic-text-loader';

const meta: Meta<typeof KineticTextLoader> = {
  title: 'Vengeance UI/KineticTextLoader',
  component: KineticTextLoader,
  tags: ['autodocs'],
  argTypes: { text: { control: 'text' } },
  args: { text: 'Loading' },
  decorators: [(Story) => <div className='flex h-48 items-center justify-center'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof KineticTextLoader>;

export const Default: Story = {};

export const OtherText: Story = { args: { text: 'Waiting' } };
