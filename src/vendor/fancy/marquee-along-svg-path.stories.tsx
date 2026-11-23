// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy MarqueeAlongSvgPath (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import MarqueeAlongSvgPath from './marquee-along-svg-path';

const meta: Meta<typeof MarqueeAlongSvgPath> = {
  title: 'Fancy/MarqueeAlongSvgPath',
  component: MarqueeAlongSvgPath,
  tags: ['autodocs'],
  argTypes: { showPath: { control: 'boolean' }, baseVelocity: { control: { type: 'range', min: 1, max: 30, step: 1 } }, direction: { control: 'radio', options: ['normal', 'reverse'] } },
  args: { path: 'M10,80 C60,10 140,10 190,80', viewBox: '0 0 200 100', showPath: true, baseVelocity: 8, repeat: 3 },
  render: (args) => (
    <div className='h-48 w-96 text-muted-foreground'>
      <MarqueeAlongSvgPath {...args}>
        {['#7c3aed', '#ec4899', '#f59e0b'].map((c) => (
          <div key={c} className='size-6 rounded-md' style={{ background: c }} />
        ))}
      </MarqueeAlongSvgPath>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof MarqueeAlongSvgPath>;

export const Default: Story = {};
