// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI InfiniteMovingCards (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { InfiniteMovingCards } from './infinite-moving-cards';
import { SAMPLE_PEOPLE } from './samples.fixture';

const meta: Meta<typeof InfiniteMovingCards> = { title: 'Aceternity/InfiniteMovingCards', component: InfiniteMovingCards, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof InfiniteMovingCards>;

export const Default: Story = {
  render: () => <InfiniteMovingCards items={SAMPLE_PEOPLE.map((p) => ({ quote: `${p.name}: best kit we've used.`, name: p.name, title: p.designation }))} direction='right' speed='slow' />,
};
