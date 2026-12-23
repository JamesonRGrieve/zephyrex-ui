// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Safari mockup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Safari } from './safari';

// An inline gradient keeps the story offline.
const SCREEN = `data:image/svg+xml;utf8,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='800'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#7c3aed'/><stop offset='1' stop-color='#0ea5e9'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/></svg>")}`;

const meta: Meta<typeof Safari> = {
  title: 'Magic UI/Safari',
  component: Safari,
  tags: ['autodocs'],
  argTypes: {
    url: { control: 'text' },
    imageSrc: { control: 'text' },
    videoSrc: { control: 'text' },
    mode: { control: 'radio', options: ['default', 'simple'] },
  },
  args: { url: 'zephyrex.ca', mode: 'default' },
  decorators: [
    (Story) => (
      <div className='w-[36rem] max-w-full'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Safari>;

export const Empty: Story = {};

export const WithScreenshot: Story = { args: { imageSrc: SCREEN } };

export const Simple: Story = { args: { mode: 'simple', imageSrc: SCREEN } };
