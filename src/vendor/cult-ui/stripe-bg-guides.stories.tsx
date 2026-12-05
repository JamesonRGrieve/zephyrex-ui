// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI StripeBgGuides (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { StripeBgGuides } from './stripe-bg-guides';

const meta: Meta<typeof StripeBgGuides> = {
  title: 'Cult UI/StripeBgGuides',
  component: StripeBgGuides,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['top-to-bottom', 'bottom-to-top', 'both', 'random'] },
    easing: { control: 'select', options: ['linear', 'easeIn', 'easeOut', 'easeInOut', 'spring'] },
    glowColor: { control: 'color' },
  },
  args: { contained: true, glowColor: '#a855f7', animationDuration: 8, randomInterval: 3000 },
  decorators: [
    (Story) => (
      <div className='relative h-96 w-full overflow-hidden rounded-lg border'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof StripeBgGuides>;

export const Default: Story = {};
export const SolidEdges: Story = { args: { columnCount: 6, solidLines: [1, 6], direction: 'top-to-bottom' } };
export const Dark: Story = {
  args: { darkMode: true, glowColor: '#22d3ee' },
  decorators: [(Story) => <div className='bg-black'><Story /></div>],
};
export const Static: Story = { args: { animated: false } };
