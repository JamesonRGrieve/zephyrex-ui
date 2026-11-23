// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Iphone mockup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Iphone } from './iphone';

// An inline gradient keeps the story offline.
const SCREEN = 'data:image/svg+xml;utf8,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='800'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#7c3aed'/><stop offset='1' stop-color='#0ea5e9'/></linearGradient></defs><rect width='400' height='800' fill='url(#g)'/></svg>");

const meta: Meta<typeof Iphone> = {
  title: 'Magic UI/Iphone',
  component: Iphone,
  tags: ['autodocs'],
  argTypes: { src: { control: 'text' }, videoSrc: { control: 'text' } },
  decorators: [
    (Story) => (
      <div className='w-64'>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Iphone>;

export const Empty: Story = {};

export const WithScreenshot: Story = { args: { src: SCREEN } };
