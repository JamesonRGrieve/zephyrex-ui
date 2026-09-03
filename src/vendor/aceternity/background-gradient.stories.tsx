// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI BackgroundGradient (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { BackgroundGradient } from './background-gradient';

const meta: Meta<typeof BackgroundGradient> = {
  title: 'Aceternity UI/BackgroundGradient',
  component: BackgroundGradient,
  tags: ['autodocs'],
  argTypes: {
    animate: { control: 'boolean' },
    className: { control: 'text' },
    containerClassName: { control: 'text' },
  },
  args: { animate: true },
};
export default meta;

type Story = StoryObj<typeof BackgroundGradient>;

export const Card: Story = {
  render: (args) => (
    <BackgroundGradient {...args} className='rounded-3xl bg-background p-6'>
      <p className='text-lg font-semibold text-foreground'>Gradient border card</p>
      <p className='text-sm text-muted-foreground'>Animated conic-ish radial gradient frame.</p>
    </BackgroundGradient>
  ),
};

export const Static: Story = {
  args: { animate: false },
  render: Card.render,
};
