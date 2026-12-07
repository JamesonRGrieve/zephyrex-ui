// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI Timer (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Timer, TimerDisplay, TimerIcon, TimerRoot } from './timer';

const meta: Meta<typeof Timer> = {
  title: 'Cult UI/Timer',
  component: Timer,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'outline', 'ghost', 'destructive'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
    format: { control: 'radio', options: ['SS.MS', 'MM:SS', 'HH:MM:SS'] },
  },
  args: { loading: true },
};
export default meta;
type Story = StoryObj<typeof Timer>;

export const Running: Story = {};
export const Stopped: Story = { args: { loading: false } };
export const MinutesOutline: Story = { args: { format: 'MM:SS', variant: 'outline', size: 'lg' } };

function Toggle() {
  const [running, setRunning] = useState(false);
  return (
    <div className='flex items-center gap-3'>
      <Timer loading={running} format='HH:MM:SS' variant='destructive' />
      <button type='button' className='rounded border px-2' onClick={() => setRunning((r) => !r)}>
        {running ? 'Stop' : 'Start'}
      </button>
    </div>
  );
}
export const StartStop: Story = { render: () => <Toggle /> };
export const Composed: Story = {
  render: () => (
    <TimerRoot variant='ghost'>
      <TimerIcon />
      <TimerDisplay time='12.34' label='Lap time 12.34 seconds' />
    </TimerRoot>
  ),
};
