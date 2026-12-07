// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GradientButtonGroup (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { ThemeProvider } from 'next-themes';
import { GradientButtonGroup } from './gradient-button-group';

const meta: Meta<typeof GradientButtonGroup> = {
  title: 'Cult UI/GradientButtonGroup',
  component: GradientButtonGroup,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ThemeProvider attribute='class' defaultTheme='dark'>
        <Story />
      </ThemeProvider>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof GradientButtonGroup>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Layers' }));
    await expect(canvas.getByRole('button', { name: 'Layers' })).toHaveAttribute('aria-current', 'page');
  },
};
