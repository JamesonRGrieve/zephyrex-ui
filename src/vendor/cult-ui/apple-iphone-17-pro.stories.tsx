// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI IPhone17ProMax (MIT), unmodified.
// It depicts Apple's iPhone and Spotify's mark, third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { IPhone17ProMax } from './apple-iphone-17-pro';

const meta: Meta<typeof IPhone17ProMax> = {
  title: 'Cult UI/AppleIPhone17Pro',
  component: IPhone17ProMax,
  tags: ['autodocs'],
  args: {
    children: <div className='p-6 text-sm text-neutral-700'>Tap the Dynamic Island to expand it.</div>,
  },
};
export default meta;
type Story = StoryObj<typeof IPhone17ProMax>;

export const Graphite: Story = {};
export const Silver: Story = { args: { frameColor: 'silver', time: '10:09', batteryLevel: 40, signalStrength: 4 } };
export const GoldExpanded: Story = { args: { frameColor: 'gold', dynamicIslandSize: 'expanded', onDynamicIslandTap: () => undefined } };
export const BlueLarge: Story = { args: { frameColor: 'blue', dynamicIslandSize: 'large', onDynamicIslandTap: () => undefined } };
export const Ultra: Story = { args: { dynamicIslandSize: 'ultra', onDynamicIslandTap: () => undefined } };
export const Bare: Story = { args: { showStatusBar: false, showHomeIndicator: false } };
