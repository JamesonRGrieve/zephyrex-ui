// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI NeumorphButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import NeumorphButton from './neumorph-button';

const meta: Meta<typeof NeumorphButton> = {
  title: 'Cult UI/NeumorphButton',
  component: NeumorphButton,
  tags: ['autodocs'],
  argTypes: {
    intent: { control: 'select', options: ['default', 'primary', 'secondary', 'danger'] },
    size: { control: 'radio', options: ['small', 'medium', 'large'] },
  },
  args: { children: 'Continue', onClick: fn() },
};
export default meta;
type Story = StoryObj<typeof NeumorphButton>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Continue' }));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
export const Primary: Story = { args: { intent: 'primary' } };
export const SecondaryLarge: Story = { args: { intent: 'secondary', size: 'large' } };
export const Danger: Story = { args: { intent: 'danger', children: 'Delete' } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const FullWidth: Story = { args: { fullWidth: true } };
