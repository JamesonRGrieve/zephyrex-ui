// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Aceternity UI Lens (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Lens } from './lens';
import { sampleImage } from './samples.fixture';

const meta: Meta<typeof Lens> = {
  title: 'Aceternity/Lens',
  component: Lens,
  tags: ['autodocs'],
  args: { children: <img src={sampleImage(3, 'Zoom me')} alt='Zoom me' width={500} height={500} className='rounded-2xl' /> },
};
export default meta;
type Story = StoryObj<typeof Lens>;

export const OnHover: Story = {};
export const Static: Story = { args: { isStatic: true, position: { x: 260, y: 150 } } };
export const StrongZoom: Story = { args: { zoomFactor: 2.5, lensSize: 120 } };
