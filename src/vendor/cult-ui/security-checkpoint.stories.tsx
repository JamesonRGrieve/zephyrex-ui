// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SecurityCheckpoint (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import SecurityCheckpointDemo, { SecurityCheckpoint } from './security-checkpoint';

const meta: Meta<typeof SecurityCheckpoint> = {
  title: 'Cult UI/SecurityCheckpoint',
  component: SecurityCheckpoint,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof SecurityCheckpoint>;

export const Default: Story = {};
export const Custom: Story = {
  args: {
    title: 'Acme',
    subtitle: 'Bot check',
    message: 'Hold tight while we confirm you are human.',
    lines: [
      { id: 'a', color: 'red' },
      { id: 'b', color: 'blue' },
      { id: 'c', color: 'red' },
    ],
  },
};
export const FullPage: Story = { render: () => <SecurityCheckpointDemo className='min-h-[400px]' /> };
