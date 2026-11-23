// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TextRevealCard (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextRevealCard, TextRevealCardDescription, TextRevealCardTitle } from './text-reveal-card';

const meta: Meta<typeof TextRevealCard> = { title: 'Aceternity/TextRevealCard', component: TextRevealCard, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof TextRevealCard>;

export const Default: Story = {
  render: () => <TextRevealCard text='You know the business' revealText='I know the chemistry'><TextRevealCardTitle>Sometimes, you just need to see it.</TextRevealCardTitle><TextRevealCardDescription>Hover to reveal.</TextRevealCardDescription></TextRevealCard>,
};
