// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI MaskedAvatars (MIT), unmodified. The default
// sample avatars load from i.pravatar.cc; these stories use local images instead.
import type { Meta, StoryObj } from '@storybook/react';
import { MaskedAvatars } from './masked-avatars';

const avatar = (initial: string, fill: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${fill}"/><text x="50" y="64" font-size="44" text-anchor="middle" fill="white" font-family="sans-serif">${initial}</text></svg>`,
  )}`;

const team = [
  { avatar: avatar('A', '#7c3aed'), name: 'Ada Park' },
  { avatar: avatar('B', '#0ea5e9'), name: 'Bo Lind' },
  { avatar: avatar('C', '#f97316'), name: 'Cy Moreau' },
  { avatar: avatar('D', '#10b981'), name: 'Dee Okafor' },
  { avatar: avatar('E', '#e11d48'), name: 'Eli Stone' },
];

const meta: Meta<typeof MaskedAvatars> = {
  title: 'Vengeance UI/MaskedAvatars',
  component: MaskedAvatars,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='p-24'>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    size: { control: { type: 'range', min: 40, max: 120, step: 2 } },
    movement: { control: { type: 'range', min: 0, max: 1.5, step: 0.02 } },
  },
  args: { avatars: team, size: 70, border: 8, column: 40, movement: 0.72, ringed: true, blurOnRest: true },
};
export default meta;

type Story = StoryObj<typeof MaskedAvatars>;

export const Default: Story = {};

export const Large: Story = { args: { size: 100, column: 60 } };

export const NoRing: Story = { args: { ringed: false } };
