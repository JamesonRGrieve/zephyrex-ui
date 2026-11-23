// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy ElementAlongPath (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import ElementAlongPath from './element-along-svg-path';

const meta: Meta<typeof ElementAlongPath> = {
  title: 'Fancy/ElementAlongPath',
  component: ElementAlongPath,
  tags: ['autodocs'],
  argTypes: { showPath: { control: 'boolean' }, duration: { control: { type: 'range', min: 1, max: 20, step: 1 } } },
  args: { path: 'M10,80 C60,10 140,10 190,80', viewBox: '0 0 200 100', showPath: true, duration: 4, animationType: 'auto' },
  render: (args) => (
    <div className='h-48 w-96 text-muted-foreground'>
      <ElementAlongPath {...args}>
        <div className='size-6 rounded-full bg-primary' />
      </ElementAlongPath>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof ElementAlongPath>;

export const Default: Story = {};
