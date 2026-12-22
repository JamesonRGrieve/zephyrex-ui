// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI MorphText (MIT), unmodified.
// Upstream's inline stylesheet @imports Space Grotesk from Google Fonts at render time.
import type { Meta, StoryObj } from '@storybook/react';
import { MorphText } from './morph-text';

const meta: Meta<typeof MorphText> = {
  title: 'Vengeance UI/MorphText',
  component: MorphText,
  tags: ['autodocs'],
  argTypes: {
    interval: { control: { type: 'range', min: 500, max: 6000, step: 100 } },
    subtext: { control: 'text' },
    fontSize: { control: 'text' },
  },
  args: { words: ['CREATE', 'DESIGN', 'DEVELOP'], interval: 3000 },
  decorators: [(Story) => <div className='flex min-h-[360px] items-center justify-center'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof MorphText>;

export const Default: Story = {};

export const WithSubtext: Story = {
  args: { words: ['FAST', 'CALM', 'CLEAR'], interval: 2000, subtext: 'Motion that reads', fontSize: '6rem' },
};
