// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI ImageRevealList (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { ImageRevealList } from './image-reveal-list';

const cover = (hue: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="110"><rect width="80" height="110" fill="hsl(${hue} 60% 50%)"/></svg>`,
  )}`;

const meta: Meta<typeof ImageRevealList> = {
  title: 'Vengeance UI/ImageRevealList',
  component: ImageRevealList,
  tags: ['autodocs'],
  args: {
    items: [
      { id: '1', number: '01', title: 'Foundations', subtitle: 'Design', image: cover(260) },
      { id: '2', number: '02', title: 'Motion', subtitle: 'Animation', image: cover(200) },
      { id: '3', number: '03', title: 'Shaders', subtitle: 'WebGL', image: cover(330) },
    ],
  },
  decorators: [(Story) => <div className='pl-32 py-8'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof ImageRevealList>;

export const Default: Story = {};
