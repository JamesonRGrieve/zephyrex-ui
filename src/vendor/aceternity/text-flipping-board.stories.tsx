// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Text Flipping Board (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TextFlippingBoard } from './text-flipping-board';

const meta: Meta<typeof TextFlippingBoard> = { title: 'Aceternity/TextFlippingBoard', component: TextFlippingBoard, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof TextFlippingBoard>;

export const WrappedText: Story = { args: { text: 'Now boarding: flight ZX 404 to the cloud' } };
export const RowsWithColours: Story = { args: { rows: ['{R}{O}{Y}{G}{B}{V}', '', 'DEPARTURES', 'ZX 101  ON TIME'], duration: 2 } };
