// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Magic UI Lens (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Lens } from './lens';

const meta: Meta<typeof Lens> = {
  title: 'Magic UI/Lens',
  component: Lens,
  tags: ['autodocs'],
  argTypes: {
    zoomFactor: { control: { type: 'range', min: 1, max: 3, step: 0.1 } },
    lensSize: { control: { type: 'range', min: 50, max: 400, step: 10 } },
    isStatic: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    lensColor: { control: 'color' },
    ariaLabel: { control: 'text' },
  },
  args: { zoomFactor: 1.3, lensSize: 170, isStatic: false, duration: 0.1, lensColor: 'black', ariaLabel: 'Zoom Area' },
};
export default meta;

type Story = StoryObj<typeof Lens>;

export const OverImage: Story = {
  render: (args) => (
    <Lens {...args}>
      <img
        src='https://placehold.co/400x300/6d28d9/ffffff?text=zoom+me'
        alt='Zoomable'
        className='rounded-xl'
        width={400}
        height={300}
      />
    </Lens>
  ),
};

export const Static: Story = {
  args: { isStatic: true, defaultPosition: { x: 200, y: 150 } },
  render: OverImage.render,
};
