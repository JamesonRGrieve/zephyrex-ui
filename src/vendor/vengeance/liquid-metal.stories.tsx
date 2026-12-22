// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Vengeance UI LiquidMetal and LiquidMetalButton (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { LiquidMetal, LiquidMetalButton } from './liquid-metal';

const meta: Meta<typeof LiquidMetalButton> = {
  title: 'Vengeance UI/LiquidMetal',
  component: LiquidMetalButton,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    borderWidth: { control: { type: 'range', min: 1, max: 12, step: 1 } },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Get started', size: 'md', borderWidth: 4 },
  decorators: [(Story) => <div className='p-12'>{Story()}</div>],
};
export default meta;

type Story = StoryObj<typeof LiquidMetalButton>;

export const Button: Story = {};

export const ButtonWithIcon: Story = {
  args: {
    icon: (
      <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
        <path d='M5 12h14M13 6l6 6-6 6' />
      </svg>
    ),
    metalConfig: { colorBack: '#6b7280', colorTint: '#e0f2fe', speed: 0.8 },
  },
};

export const Background: StoryObj<typeof LiquidMetal> = {
  render: () => (
    <div className='relative h-[360px] w-full overflow-hidden rounded-xl'>
      <LiquidMetal colorBack='#9ca3af' colorTint='#ffffff' speed={0.6} repetition={5} distortion={0.2} />
    </div>
  ),
};
