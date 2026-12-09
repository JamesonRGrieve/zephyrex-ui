// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI LogoCarousel (MIT), unmodified.
// The logos are third-party trademarks, shown as upstream ships them (see PROVENANCE).
import type { Meta, StoryObj } from '@storybook/react';
import LogoCarousel from './logo-carousel';

const meta: Meta<typeof LogoCarousel> = {
  title: 'Cult UI/LogoCarousel',
  component: LogoCarousel,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof LogoCarousel>;

export const TwoColumns: Story = {};
export const FourColumns: Story = { args: { columnCount: 4 } };
