// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI IllustrationGraph (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { IllustrationGraph } from './illustration-graph';

const meta: Meta<typeof IllustrationGraph> = {
  title: 'Cult UI/IllustrationGraph',
  component: IllustrationGraph,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof IllustrationGraph>;

export const Default: Story = {};
export const Healthy: Story = { args: { showHighlightArea: false, badgeText: '2xx', headerText: 'api / latency / p95' } };
export const NarrowIncident: Story = { args: { errorRegion: { start: 270, end: 320 }, yAxisLabels: ['9%', '4%', '0%'] } };
