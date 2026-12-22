// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI StackedLogos (MIT), unmodified.
// The in/out cycling and hover glow come from Vengeance's own `.stacked-logos*`
// stylesheet (not vendored), so here each cell shows its stacked logos still.
import type { Meta, StoryObj } from '@storybook/react';
import { StackedLogos } from './stacked-logos';

const logo = (label: string) => (
  <svg key={label} viewBox='0 0 120 32' role='img' aria-label={label}>
    <text x='0' y='24' fontSize='22' fontWeight='700'>
      {label}
    </text>
  </svg>
);

const meta: Meta<typeof StackedLogos> = {
  title: 'Vengeance UI/StackedLogos',
  component: StackedLogos,
  tags: ['autodocs'],
  argTypes: {
    duration: { control: { type: 'range', min: 5, max: 60, step: 1 } },
    stagger: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    logoWidth: { control: 'text' },
  },
  args: {
    logoGroups: [
      ['Acme', 'Globex', 'Initech'].map(logo),
      ['Umbrella', 'Hooli', 'Stark'].map(logo),
      ['Wayne', 'Tyrell', 'Cyberdyne'].map(logo),
    ],
    duration: 30,
    stagger: 0,
    logoWidth: '200px',
  },
};
export default meta;

type Story = StoryObj<typeof StackedLogos>;

export const Default: Story = {};

export const Narrow: Story = { args: { logoWidth: '140px', stagger: 0.5 } };
