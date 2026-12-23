// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI AnimatedNumber and AnimatedScore (MIT), unmodified.
// The wrapper steps the value so the digit strips roll.
import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';
import { AnimatedNumber, AnimatedScore } from './animated-number';

function Ticker({ kind, start, step, every }: { kind: 'number' | 'score'; start: number; step: number; every: number }) {
  const [value, setValue] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setValue((v) => v + step), every);
    return () => clearInterval(id);
  }, [step, every]);
  return kind === 'number' ? (
    <AnimatedNumber value={value} className='text-5xl font-bold tabular-nums' />
  ) : (
    <AnimatedScore value={value} className='w-40 bg-neutral-900 text-4xl font-bold text-white' />
  );
}

const meta: Meta<typeof Ticker> = {
  title: 'Vengeance UI/AnimatedNumber',
  component: Ticker,
  tags: ['autodocs'],
  argTypes: {
    kind: { control: 'inline-radio', options: ['number', 'score'] },
    every: { control: { type: 'range', min: 300, max: 3000, step: 100 } },
  },
  args: { kind: 'number', start: 1280, step: 7, every: 1200 },
};
export default meta;

type Story = StoryObj<typeof Ticker>;

export const RollingNumber: Story = {};

export const Countdown: Story = { args: { start: 100, step: -3 } };

export const Score: Story = { args: { kind: 'score', start: 40, step: 5 } };

export const Static: Story = {
  render: () => <AnimatedNumber value={2026} className='text-6xl font-bold' />,
};
