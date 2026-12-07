// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI NetworkPolicySection (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Zap } from 'lucide-react';
import { NetworkPolicySection } from './marketing-feature-code';

const meta: Meta<typeof NetworkPolicySection> = {
  title: 'Cult UI/MarketingFeatureCode',
  component: NetworkPolicySection,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof NetworkPolicySection>;

export const Default: Story = {};
export const CustomFeatures: Story = {
  args: { features: [{ icon: Zap, title: 'Fast cold starts:', description: 'under 200 ms' }] },
};
