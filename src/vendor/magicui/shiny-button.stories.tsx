// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI ShinyButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ShinyButton } from './shiny-button';

const meta: Meta<typeof ShinyButton> = {
  title: 'Magic UI/ShinyButton',
  component: ShinyButton,
  tags: ['autodocs'],
  argTypes: { className: { control: 'text' } },
  args: { children: 'Shiny button', onClick: fn() },
};
export default meta;

type Story = StoryObj<typeof ShinyButton>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Shiny button' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const CustomStyle: Story = { args: { className: 'rounded-full px-10' } };
