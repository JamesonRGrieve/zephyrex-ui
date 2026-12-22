// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LiquidOcean (MIT), unmodified. Renders with three.js.
import type { Meta, StoryObj } from '@storybook/react';
import { LiquidOcean } from './liquid-ocean';

const meta: Meta<typeof LiquidOcean> = {
  title: 'Vengeance UI/LiquidOcean',
  component: LiquidOcean,
  tags: ['autodocs'],
  argTypes: {
    fov: { control: { type: 'range', min: 10, max: 60, step: 1 } },
    rotationSpeed: { control: { type: 'range', min: 0, max: 0.01, step: 0.0005 } },
    boatCount: { control: { type: 'range', min: 0, max: 20, step: 1 } },
    waveAmplitude: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    oceanOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    showGrid: { control: 'boolean' },
    showBoats: { control: 'boolean' },
    showWireframe: { control: 'boolean' },
  },
  decorators: [(Story) => <div className='h-[480px] w-full'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof LiquidOcean>;

export const Default: Story = {};

export const WithTitle: Story = {
  args: {
    accentColor: 0x22d3ee,
    children: (
      <div className='flex h-full items-center justify-center'>
        <h1 className='text-5xl font-bold text-white'>Liquid ocean</h1>
      </div>
    ),
  },
};
