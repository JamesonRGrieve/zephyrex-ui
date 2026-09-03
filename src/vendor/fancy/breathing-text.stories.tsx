// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy BreathingText (MIT), unmodified.
// Animates font-variation-settings; needs a variable font to visibly "breathe".
import type { Meta, StoryObj } from '@storybook/react';
import BreathingText from './breathing-text';

const meta: Meta<typeof BreathingText> = {
  title: 'Fancy/BreathingText',
  component: BreathingText,
  tags: ['autodocs'],
  argTypes: {
    staggerDuration: { control: { type: 'range', min: 0, max: 0.5, step: 0.02 } },
    staggerFrom: { control: 'select', options: ['first', 'last', 'center'] },
    repeatDelay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
  },
  args: {
    children: 'Breathing',
    fromFontVariationSettings: "'wght' 100, 'slnt' 0",
    toFontVariationSettings: "'wght' 800, 'slnt' -10",
    staggerDuration: 0.1,
    staggerFrom: 'first',
    repeatDelay: 0.1,
  },
};
export default meta;

type Story = StoryObj<typeof BreathingText>;

export const Default: Story = {
  render: (args) => <BreathingText {...args} className='text-5xl font-semibold text-primary' />,
};

export const FromCenter: Story = {
  args: { staggerFrom: 'center' },
  render: Default.render,
};
