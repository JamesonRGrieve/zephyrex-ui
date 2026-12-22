// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LogoSlider (MIT), unmodified.
// The marquee motion and blur masks come from Vengeance's own `.logo-slider*`
// stylesheet (not vendored), so here the track renders still.
import type { Meta, StoryObj } from '@storybook/react';
import { LogoSlider } from './logo-slider';

const logo = (label: string) => (
  <svg key={label} viewBox='0 0 120 40' role='img' aria-label={label}>
    <text x='0' y='28' fontSize='24' fontWeight='700'>
      {label}
    </text>
  </svg>
);

const meta: Meta<typeof LogoSlider> = {
  title: 'Vengeance UI/LogoSlider',
  component: LogoSlider,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['left', 'right'] },
    speed: { control: { type: 'range', min: 10, max: 120, step: 5 } },
    showBlur: { control: 'boolean' },
    pauseOnHover: { control: 'boolean' },
  },
  args: {
    logos: ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark'].map(logo),
    direction: 'left',
    speed: 60,
    showBlur: true,
    pauseOnHover: false,
  },
};
export default meta;

type Story = StoryObj<typeof LogoSlider>;

export const Default: Story = {};

export const Reverse: Story = { args: { direction: 'right', pauseOnHover: true } };
