// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI TypewriterEffect (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { TypewriterEffect, TypewriterEffectSmooth } from './typewriter-effect';


const meta: Meta<typeof TypewriterEffect> = { title: 'Aceternity/TypewriterEffect', component: TypewriterEffect, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof TypewriterEffect>;

export const Default: Story = {
  render: () => <TypewriterEffect words={[{ text: 'Build' }, { text: 'awesome' }, { text: 'apps', className: 'text-primary' }]} />,
};
