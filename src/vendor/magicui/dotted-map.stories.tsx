// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI DottedMap (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DottedMap } from './dotted-map';

const markers = [
  { lat: 40.7128, lng: -74.006, size: 0.4 },
  { lat: 51.5074, lng: -0.1278, size: 0.4 },
  { lat: 35.6762, lng: 139.6503, size: 0.4, pulse: true },
  { lat: -33.8688, lng: 151.2093, size: 0.4 },
];

const meta: Meta<typeof DottedMap> = {
  title: 'Magic UI/DottedMap',
  component: DottedMap,
  tags: ['autodocs'],
  argTypes: {
    width: { control: { type: 'range', min: 60, max: 300, step: 10 } },
    height: { control: { type: 'range', min: 30, max: 150, step: 5 } },
    mapSamples: { control: { type: 'range', min: 1000, max: 10000, step: 500 } },
    dotColor: { control: 'color' },
    markerColor: { control: 'color' },
    dotRadius: { control: { type: 'range', min: 0.1, max: 1, step: 0.1 } },
    stagger: { control: 'boolean' },
    pulse: { control: 'boolean' },
  },
  args: {
    width: 150,
    height: 75,
    mapSamples: 5000,
    markers,
    markerColor: '#FF6900',
    dotRadius: 0.2,
    stagger: true,
    pulse: false,
  },
};
export default meta;

type Story = StoryObj<typeof DottedMap>;

export const WorldMarkers: Story = {
  render: (args) => (
    <div className='w-full max-w-3xl text-muted-foreground'>
      <DottedMap {...args} />
    </div>
  ),
};

export const Pulsing: Story = {
  args: { pulse: true },
  render: WorldMarkers.render,
};
