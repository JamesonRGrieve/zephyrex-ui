// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy GooeySvgFilter (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import GooeySvgFilter from './gooey-svg-filter';

const meta: Meta<typeof GooeySvgFilter> = {
  title: 'Fancy/GooeySvgFilter',
  component: GooeySvgFilter,
  tags: ['autodocs'],
  argTypes: { strength: { control: { type: 'range', min: 1, max: 30, step: 1 } } },
  args: { id: 'gooey-story', strength: 10 },
  render: (args) => (
    <>
      <GooeySvgFilter {...args} />
      <div className='flex gap-0' style={{ filter: `url(#${args.id})` }}>
        <div className='size-20 rounded-full bg-primary' />
        <div className='-ml-6 size-20 rounded-full bg-primary' />
      </div>
    </>
  ),
};
export default meta;
type Story = StoryObj<typeof GooeySvgFilter>;

export const Default: Story = {};
export const Strong: Story = { args: { strength: 20 } };
