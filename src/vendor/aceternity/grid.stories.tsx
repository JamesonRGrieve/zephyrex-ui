// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Grid background (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import GridBackgroundPreview from './grid';

const meta: Meta<typeof GridBackgroundPreview> = { title: 'Aceternity/GridBackground', component: GridBackgroundPreview, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof GridBackgroundPreview>;

export const Default: Story = {};
