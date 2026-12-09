// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI CircuitBoard (MIT), unmodified.
// Its cards carry the React, Turbopack, SWC and Rust marks, third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { CircuitBoard } from './circuit-board';

const meta: Meta<typeof CircuitBoard> = {
  title: 'Cult UI/CircuitBoard',
  component: CircuitBoard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof CircuitBoard>;

export const Default: Story = {};
export const Dark: Story = {
  decorators: [
    (Story) => (
      <div className='dark bg-neutral-950 p-8'>
        <Story />
      </div>
    ),
  ],
};
