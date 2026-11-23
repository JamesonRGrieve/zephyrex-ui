// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI FocusCards (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { FocusCards } from './focus-cards';
import { SAMPLE_IMAGES } from './samples.fixture';

const meta: Meta<typeof FocusCards> = { title: 'Aceternity/FocusCards', component: FocusCards, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof FocusCards>;

export const Default: Story = {
  render: () => <FocusCards cards={SAMPLE_IMAGES.slice(0, 6).map((src, i) => ({ title: `Destination ${i + 1}`, src }))} />,
};
