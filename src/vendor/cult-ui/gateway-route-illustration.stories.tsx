// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GatewayRouting illustration (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GatewayRouting } from './gateway-route-illustration';

const meta: Meta<typeof GatewayRouting> = {
  title: 'Cult UI/GatewayRouteIllustration',
  component: GatewayRouting,
  tags: ['autodocs'],
  argTypes: { topArcColor: { control: 'color' }, bottomArcColor: { control: 'color' }, leftArcColor: { control: 'color' } },
};
export default meta;
type Story = StoryObj<typeof GatewayRouting>;

export const Default: Story = {};
export const NoRing: Story = { args: { showGradientRing: false, width: 528, height: 240 } };
export const Dark: Story = {
  args: { backgroundColor: '#0a0a0a', iconBoxFill: '#171717', iconBoxStroke: '#333', logoColor: 'white', iconColor: '#eee', gradientColor: '#e5e5e5' },
};
