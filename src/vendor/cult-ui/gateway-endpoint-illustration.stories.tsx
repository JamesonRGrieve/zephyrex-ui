// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI GatewayEndpoint illustration (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GatewayEndpoint } from './gateway-endpoint-illustration';

const meta: Meta<typeof GatewayEndpoint> = {
  title: 'Cult UI/GatewayEndpointIllustration',
  component: GatewayEndpoint,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof GatewayEndpoint>;

export const Default: Story = {};
export const NoCircles: Story = { args: { showRadialCircles: false } };
export const Recoloured: Story = { args: { topLeftLineColor: '#a855f7', bottomRightLineColor: '#22c55e', iconColor: '#7c3aed' } };
