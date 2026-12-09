// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AgentSuggestCardStack (MIT), unmodified.
// Its default row icon is the Vercel mark, a third-party trademark (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { AgentSuggestCardStack } from './agent-suggest-card-stack';

const meta: Meta<typeof AgentSuggestCardStack> = {
  title: 'Cult UI/AgentSuggestCardStack',
  component: AgentSuggestCardStack,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof AgentSuggestCardStack>;

export const Default: Story = {};
export const FailedDeploy: Story = {
  args: {
    headerTitle: 'Fix flaky build #812',
    headerBadge: 'Draft',
    commitButtonText: 'Open pull request',
    suggestions: [
      { id: 'a', title: 'Preview', progress: 64, status: 'success' },
      { id: 'b', title: 'Production', progress: 30, status: 'error' },
    ],
  },
};
export const CustomIconAndSize: Story = {
  args: {
    width: 666,
    height: 267,
    logoIcon: <circle cx='8' cy='8' r='7' fill='#6366f1' />,
  },
};
