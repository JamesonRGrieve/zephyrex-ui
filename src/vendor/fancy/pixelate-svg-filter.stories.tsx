// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy PixelateSvgFilter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import PixelateSvgFilter from './pixelate-svg-filter';

const meta: Meta<typeof PixelateSvgFilter> = {
  title: 'Fancy/PixelateSvgFilter',
  component: PixelateSvgFilter,
  tags: ['autodocs'],
  argTypes: { size: { control: { type: 'range', min: 2, max: 40, step: 1 } }, crossLayers: { control: 'boolean' } },
  args: { id: 'pixelate-story', size: 12, crossLayers: false },
  render: (args) => (
    <div className='relative'>
      <PixelateSvgFilter {...args} />
      <div className='size-48 rounded-xl bg-gradient-to-br from-primary to-accent' style={{ filter: `url(#${args.id})` }} />
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof PixelateSvgFilter>;

export const Default: Story = {};
export const Coarse: Story = { args: { size: 30, crossLayers: true } };
