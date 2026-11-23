// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy Float (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import Float from './float';

const meta: Meta<typeof Float> = {
  title: 'Fancy/Float',
  component: Float,
  tags: ['autodocs'],
  argTypes: { speed: { control: { type: 'range', min: 0.1, max: 3, step: 0.1 } } },
  args: { speed: 0.5, amplitude: [10, 30, 30], rotationRange: [15, 15, 7.5] },
  render: (args) => (
    <div className='flex h-64 items-center justify-center'>
      <Float {...args}>
        <div className='size-24 rounded-xl bg-primary' />
      </Float>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Float>;

export const Gentle: Story = {};
export const Lively: Story = { args: { speed: 2, amplitude: [20, 40, 20] } };
