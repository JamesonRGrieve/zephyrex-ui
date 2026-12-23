// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI CreepyButton (MIT), unmodified. Move the pointer
// over it: the cover swings open and the eyes follow.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { CreepyButton } from './creepy-button';

const meta: Meta<typeof CreepyButton> = {
  title: 'Vengeance UI/CreepyButton',
  component: CreepyButton,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='p-16'>
        <Story />
      </div>
    ),
  ],
  args: { children: 'Click me', onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof CreepyButton>;

export const Default: Story = {};

export const Rose: Story = { args: { children: 'Trick or treat', coverClassName: 'bg-rose-500' } };

export const Click: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
