// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy TextRotate (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import TextRotate from './text-rotate';

const meta: Meta<typeof TextRotate> = {
  title: 'Fancy/TextRotate',
  component: TextRotate,
  tags: ['autodocs'],
  argTypes: {
    rotationInterval: { control: { type: 'range', min: 500, max: 5000, step: 100 } },
    staggerFrom: { control: 'radio', options: ['first', 'last', 'center', 'random'] },
    splitBy: { control: 'radio', options: ['characters', 'words', 'lines'] },
    loop: { control: 'boolean' },
    auto: { control: 'boolean' },
  },
  args: { texts: ['fancy', 'fun', 'lovely', 'weird'], rotationInterval: 2000, staggerDuration: 0.025, loop: true, auto: true },
  decorators: [(Story) => <div className='text-3xl font-semibold text-foreground'><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof TextRotate>;

export const Default: Story = {};
export const Words: Story = { args: { texts: ['Design faster', 'Ship sooner'], splitBy: 'words' } };
