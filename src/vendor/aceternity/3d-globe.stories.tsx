// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI 3D Globe (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { sampleImage } from './samples.fixture';
import { Globe3D } from './3d-globe';

const meta: Meta<typeof Globe3D> = {
  title: 'Aceternity/Globe3D',
  component: Globe3D,
  tags: ['autodocs'],
  args: {
    markers: [
      { lat: 53.5461, lng: -113.4938, src: sampleImage(0, 'YEG'), label: 'Edmonton' },
      { lat: 51.5074, lng: -0.1278, src: sampleImage(1, 'LHR'), label: 'London' },
      { lat: 35.6762, lng: 139.6503, src: sampleImage(2, 'NRT'), label: 'Tokyo' },
    ],
  },
};
export default meta;
type Story = StoryObj<typeof Globe3D>;

export const Default: Story = {};
export const Atmosphere: Story = { args: { config: { showAtmosphere: true, atmosphereColor: '#a855f7', autoRotateSpeed: 1, showWireframe: true } } };
