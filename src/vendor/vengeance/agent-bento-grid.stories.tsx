// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AgentBentoGrid (MIT), unmodified. Four of the
// five cards animate on their own timers; the content is upstream's built-in demo copy.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { AgentBentoGrid, Card5, FeatCard } from './agent-bento-grid';

const meta: Meta<typeof AgentBentoGrid> = {
  title: 'Vengeance UI/AgentBentoGrid',
  component: AgentBentoGrid,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof AgentBentoGrid>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(5);
  },
};

export const SingleCard: Story = {
  render: () => (
    <div className='max-w-sm'>
      <FeatCard title='Tool Inspector' description='One card on its own.' className='h-[260px]'>
        <Card5 />
      </FeatCard>
    </div>
  ),
};
