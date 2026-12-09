// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI FluidRendering illustration (MIT), unmodified.
// Its default marks are Vercel, Shopify, BigCommerce and Contentful trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { FluidRendering } from './illustration-fluid-rendering';

const meta: Meta<typeof FluidRendering> = {
  title: 'Cult UI/IllustrationFluidRendering',
  component: FluidRendering,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FluidRendering>;

export const Default: Story = {};
export const Large: Story = { args: { width: 896, height: 390 } };
export const Recoloured: Story = {
  args: {
    lineColorTeal: '#a855f7',
    lineColorBlue: '#ec4899',
    lineColorOrange: '#f97316',
    lineColorRed: '#14b8a6',
    textColor: '#0f172a',
  },
};
export const CustomIcons: Story = {
  args: {
    topIcon: <circle cx='8' cy='8' r='6' fill='#22c55e' />,
    upperMidIcon: <rect width='14' height='14' rx='3' fill='#3b82f6' />,
    lowerMidIcon: <circle cx='8' cy='8' r='6' fill='#eab308' />,
    bottomIcon: <rect width='14' height='14' fill='#ef4444' />,
  },
};
