// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI GenerateButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { GenerateButton } from './generate-button';

const meta: Meta<typeof GenerateButton> = {
  title: 'Vengeance UI/GenerateButton',
  component: GenerateButton,
  tags: ['autodocs'],
  argTypes: {
    hue: { control: { type: 'range', min: 0, max: 360, step: 1 } },
    isGenerating: { control: 'boolean' },
  },
  args: { hue: 210 },
  decorators: [(Story) => <div className='flex h-40 items-center justify-center bg-neutral-900'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof GenerateButton>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('data-generating', 'true');
  },
};

export const Generating: Story = { args: { isGenerating: true, hue: 280 } };
