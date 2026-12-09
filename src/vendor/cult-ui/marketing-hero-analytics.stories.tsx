// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI AnalyticsHero (MIT), unmodified.
// Its copy names Vercel, and its sources list Google, Vercel, X, Y Combinator, Splitbee,
// Linear and GitHub with their marks: third-party trademarks (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import { AnalyticsHero } from './marketing-hero-analytics';

const meta: Meta<typeof AnalyticsHero> = {
  title: 'Cult UI/MarketingHeroAnalytics',
  component: AnalyticsHero,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof AnalyticsHero>;

export const Default: Story = {};
export const CustomCopyAndData: Story = {
  args: {
    title: 'See every request as it lands.',
    description: 'Live traffic, logs and referrers in one place.',
    deployLabel: 'Start free',
    demoLabel: 'Talk to sales',
    data: [
      { label: 'Mon', value: 1200 },
      { label: 'Tue', value: 2400 },
      { label: 'Wed', value: 1800 },
      { label: 'Thu', value: 3600 },
    ],
    sources: [
      { name: 'github.com', visitors: 900, icon: 'github' },
      { name: 'linear.app', visitors: 450, icon: 'linear' },
    ],
    logs: [{ time: '09:12', rt: 'fe', method: 'POST', status: 201, path: '/api/signup' }],
  },
};
