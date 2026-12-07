// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI IllustrationCardGrid (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { GatewayEndpoint } from './gateway-endpoint-illustration';
import { GatewayRouting } from './gateway-route-illustration';
import { IllustrationCardGrid } from './illustration-card-grid';

const meta: Meta<typeof IllustrationCardGrid> = {
  title: 'Cult UI/IllustrationCardGrid',
  component: IllustrationCardGrid,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof IllustrationCardGrid>;

export const Default: Story = {};
export const TwoCards: Story = {
  args: {
    items: [
      { title: 'Route anywhere', description: 'One endpoint for every model.', illustration: <GatewayEndpoint /> },
      { title: 'Fail over', description: 'Automatic fallbacks.', illustration: <GatewayRouting /> },
    ],
  },
};
