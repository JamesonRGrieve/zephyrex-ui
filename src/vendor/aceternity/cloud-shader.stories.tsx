// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Cloud Shader (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { CloudShader } from './cloud-shader';

const meta: Meta<typeof CloudShader> = {
  title: 'Aceternity/CloudShader',
  component: CloudShader,
  tags: ['autodocs'],
  args: { className: 'h-[400px] rounded-2xl', children: <h2 className='text-4xl font-bold text-white'>Head in the clouds</h2> },
};
export default meta;
type Story = StoryObj<typeof CloudShader>;

export const Default: Story = {};
export const Sunset: Story = { args: { skyTopColor: '#1e1b4b', skyBottomColor: '#f97316', cloudColor: '#fde68a', count: 4, speed: 0.6 } };
