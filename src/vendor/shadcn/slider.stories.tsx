// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored shadcn/ui Slider (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './slider';

const meta: Meta<typeof Slider> = {
  title: 'shadcn/Slider',
  component: Slider,
  tags: ['autodocs'],
  argTypes: { disabled: { control: 'boolean' }, step: { control: 'number' } },
  args: { defaultValue: [50], max: 100, step: 1, disabled: false, 'aria-label': 'Volume' },
  render: (args) => <Slider {...args} className='w-64' />,
};
export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};
export const Stepped: Story = { args: { step: 10, defaultValue: [30] } };
export const Disabled: Story = { args: { disabled: true } };
