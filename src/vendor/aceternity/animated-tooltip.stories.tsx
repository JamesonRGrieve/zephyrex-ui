// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI AnimatedTooltip (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { AnimatedTooltip } from './animated-tooltip';
import { SAMPLE_PEOPLE } from './samples.fixture';

const meta: Meta<typeof AnimatedTooltip> = { title: 'Aceternity/AnimatedTooltip', component: AnimatedTooltip, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof AnimatedTooltip>;

export const Default: Story = {
  render: () => <div className='flex'><AnimatedTooltip items={SAMPLE_PEOPLE} /></div>,
};
