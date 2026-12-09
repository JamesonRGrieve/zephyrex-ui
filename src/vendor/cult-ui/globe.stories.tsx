// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI Globe (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { DefaultShowcaseGlobe, MarketingHeroGlobe } from './globe';

const meta: Meta<typeof MarketingHeroGlobe> = {
  title: 'Cult UI/Globe',
  component: MarketingHeroGlobe,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof MarketingHeroGlobe>;

export const Hero: Story = {
  args: {
    title: 'Zephyrex UI',
    headingSubtitle: 'Components you can ship today.',
    subtitle: 'Drag the globe to spin it; it slows while you hover.',
    orbitPhrase: 'Vendored · tested · tokenized · ',
  },
};

export const NoEyebrow: Story = { args: { hideEyebrow: true } };

export const GlobeOnly: Story = {
  render: () => <DefaultShowcaseGlobe globeSize={420} title='ZEPHYREX' orbitPhrase='Around the world · ' />,
};
