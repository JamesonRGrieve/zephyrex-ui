// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI HeroHighlight (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { HeroHighlight, Highlight as TextHighlight } from './hero-highlight';

const meta: Meta<typeof HeroHighlight> = {
  title: 'Aceternity/HeroHighlight',
  component: HeroHighlight,
  tags: ['autodocs'],
  
  
};
export default meta;
type Story = StoryObj<typeof HeroHighlight>;

export const Default: Story = {
  render: () => (
    <HeroHighlight>
      <h2 className='text-3xl font-bold'>
        With insomnia, nothing&apos;s real. <TextHighlight className='text-black'>Copy of a copy.</TextHighlight>
      </h2>
    </HeroHighlight>
  ),
};
