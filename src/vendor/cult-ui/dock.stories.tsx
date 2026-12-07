// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI Dock (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { Dock, DockCard, DockCardInner, DockDivider } from './dock';

const apps = ['https://placehold.co/96/7c3aed/fff/png', 'https://placehold.co/96/0ea5e9/fff/png', 'https://placehold.co/96/22c55e/fff/png'];

const meta: Meta<typeof Dock> = {
  title: 'Cult UI/Dock',
  component: Dock,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className='relative h-64 w-full'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof Dock>;

export const Default: Story = {
  render: () => (
    <Dock className='left-1/2'>
      {apps.map((src, index) => (
        <DockCard key={src} id={`${index}`}>
          <DockCardInner src={src} id={`${index}`}>
            <span className='text-xs'>Open</span>
          </DockCardInner>
        </DockCard>
      ))}
      <DockDivider />
      <DockCard id='9'>
        <DockCardInner src={apps[0]} id='9' />
      </DockCard>
    </Dock>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole('button')[0]);
    await expect(await canvas.findByText('Open')).toBeInTheDocument();
  },
};
