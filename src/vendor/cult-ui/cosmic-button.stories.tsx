// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CosmicButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { CosmicButton } from './cosmic-button';

const meta: Meta<typeof CosmicButton> = {
  title: 'Cult UI/CosmicButton',
  component: CosmicButton,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CosmicButton>;

export const AsLink: Story = { args: { href: '#docs', children: 'Read the docs' } };
export const Placeholder: Story = { args: { href: '#' } };
export const AsButton: Story = {
  render: (args) => (
    <CosmicButton as='button' type='button' onClick={args.onClick as never}>
      Launch
    </CosmicButton>
  ),
  args: { onClick: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Launch' }));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
