// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI World Map (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import WorldMap from './world-map';

const meta: Meta<typeof WorldMap> = {
  title: 'Aceternity/WorldMap',
  component: WorldMap,
  tags: ['autodocs'],
  args: {
    dots: [
      { start: { lat: 53.5461, lng: -113.4938, label: 'Edmonton' }, end: { lat: 51.5074, lng: -0.1278, label: 'London' } },
      { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 28.6139, lng: 77.209 } },
      { start: { lat: 28.6139, lng: 77.209 }, end: { lat: -33.8688, lng: 151.2093 } },
    ],
  },
};
export default meta;
type Story = StoryObj<typeof WorldMap>;

export const Default: Story = {};
export const CustomLine: Story = { args: { lineColor: '#a855f7' } };
