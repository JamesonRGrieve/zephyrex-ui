// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GatewayOverhead illustration (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import GatewayOverhead from './gateway-svg-illustration';

const meta: Meta<typeof GatewayOverhead> = {
  title: 'Cult UI/GatewaySvgIllustration',
  component: GatewayOverhead,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof GatewayOverhead>;

export const Default: Story = {};
export const NoGrid: Story = { args: { showBackgroundGrid: false } };
export const Recoloured: Story = { args: { leftLineColor: '#22c55e', centerLineColor: '#a855f7', rightLineColor: '#0ea5e9' } };
