// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI SolarSystem (MIT), unmodified.
// Its default planets draw third-party logos (React, Next.js, Flutter, Vue, TypeScript,
// Python, Rust, Go), vendored as is under operator decision #230.
import type { Meta, StoryObj } from '@storybook/react';
import { SolarSystem } from './solar-system';

const dot = (color: string) => (
  <svg viewBox='0 0 20 20' className='h-5 w-5' aria-hidden='true'>
    <circle cx='10' cy='10' r='8' fill={color} />
  </svg>
);

const meta: Meta<typeof SolarSystem> = {
  title: 'Vengeance UI/SolarSystem',
  component: SolarSystem,
  tags: ['autodocs'],
  argTypes: {
    isPaused: { control: 'boolean' },
    speedMultiplier: { control: { type: 'range', min: 0.25, max: 4, step: 0.25 } },
  },
  args: { isPaused: false, speedMultiplier: 1 },
  decorators: [(Story) => <div className='flex min-h-[520px] items-center justify-center bg-zinc-950'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof SolarSystem>;

export const Default: Story = {};

export const Paused: Story = { args: { isPaused: true } };

export const CustomOrbits: Story = {
  args: {
    orbits: [
      {
        id: 'inner',
        name: 'Design',
        radiusClass: 'var(--radius-inner)',
        radiusPx: 175,
        speed: 18,
        items: [
          { id: 'tokens', label: 'Tokens', color: '#a78bfa', svg: dot('#a78bfa') },
          { id: 'motion', label: 'Motion', color: '#f472b6', svg: dot('#f472b6') },
        ],
      },
      {
        id: 'outer',
        name: 'Build',
        radiusClass: 'var(--radius-mid)',
        radiusPx: 285,
        speed: 30,
        items: [
          { id: 'tests', label: 'Tests', color: '#34d399', svg: dot('#34d399') },
          { id: 'stories', label: 'Stories', color: '#fbbf24', svg: dot('#fbbf24') },
          { id: 'exports', label: 'Exports', color: '#60a5fa', svg: dot('#60a5fa') },
        ],
      },
    ],
  },
};
