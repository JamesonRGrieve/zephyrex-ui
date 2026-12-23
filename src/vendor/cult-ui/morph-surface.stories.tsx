// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI MorphSurface (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { MessageSquare } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { MorphSurface } from './morph-surface';

const meta: Meta<typeof MorphSurface> = {
  title: 'Cult UI/MorphSurface',
  component: MorphSurface,
  tags: ['autodocs'],
  args: {
    onSubmit: async () =>
      new Promise((resolve) => {
        setTimeout(resolve, 300);
      }),
  },
};
export default meta;
type Story = StoryObj<typeof MorphSurface>;

export const Feedback: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Feedback' }));
    await expect(await canvas.findByPlaceholderText("What's on your mind?")).toBeInTheDocument();
  },
};

export const CustomLabels: Story = {
  args: {
    triggerLabel: 'Report a bug',
    triggerIcon: <MessageSquare className='size-4' />,
    placeholder: 'What went wrong?',
    expandedWidth: 420,
    expandedHeight: 240,
  },
};

export const SlowMotion: Story = { args: { animationSpeed: 3 } };
