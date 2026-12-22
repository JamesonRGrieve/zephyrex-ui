// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI InteractiveKeyboard (MIT), unmodified.
// Hover the keyboard and type: keys light up while the pointer is over it.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { InteractiveKeyboard } from './interactive-keyboard';

const meta: Meta<typeof InteractiveKeyboard> = {
  title: 'Vengeance UI/InteractiveKeyboard',
  component: InteractiveKeyboard,
  tags: ['autodocs'],
  args: { onKeyClick: fn(), onKeyPress: fn() },
};
export default meta;

type Story = StoryObj<typeof InteractiveKeyboard>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const caps = canvas.getByText('caps lock').closest('button') as HTMLButtonElement;
    await userEvent.click(caps);
    await expect(caps).toHaveAttribute('aria-pressed', 'true');
    await expect(args.onKeyClick).toHaveBeenCalledWith('caps lock');
  },
};

export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className='dark bg-zinc-950'>
        <Story />
      </div>
    ),
  ],
};
