// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI SharedTooltipAvatars (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from 'storybook/test';
import { SharedTooltipAvatars } from './shared-tooltip-avatars';

const avatar = (initial: string, fill: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="${fill}"/><text x="28" y="36" font-size="24" text-anchor="middle" fill="white" font-family="sans-serif">${initial}</text></svg>`,
  )}`;

const meta: Meta<typeof SharedTooltipAvatars> = {
  title: 'Vengeance UI/SharedTooltipAvatars',
  component: SharedTooltipAvatars,
  tags: ['autodocs'],
  args: {
    items: [
      { id: '1', name: 'Ada Park', image: avatar('A', '#7c3aed') },
      { id: '2', name: 'Bo Lindqvist', image: avatar('B', '#0ea5e9') },
      { id: '3', name: 'Cy Moreau', image: avatar('C', '#f97316') },
      { id: '4', name: 'Dee Okafor', image: avatar('D', '#10b981') },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof SharedTooltipAvatars>;

export const Default: Story = {};

export const Hovered: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getAllByRole('listitem')[1] as HTMLElement);
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Bo Lindqvist');
  },
};
