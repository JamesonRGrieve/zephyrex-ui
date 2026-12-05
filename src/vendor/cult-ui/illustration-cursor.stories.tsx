// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI illustration cursors (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { Cursor, CursorDemo } from './illustration-cursor';

const meta: Meta<typeof Cursor> = {
  title: 'Cult UI/IllustrationCursor',
  component: Cursor,
  tags: ['autodocs'],
  argTypes: { side: { control: 'radio', options: ['left', 'right'] }, color: { control: 'color' } },
  args: { name: 'Ada', color: '#7c3aed', side: 'left', style: { left: 40, top: 40 } },
  decorators: [
    (Story) => (
      <div className='relative h-40 w-80 rounded-lg border'>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof Cursor>;

export const Single: Story = {};
export const RightSideDelayed: Story = { args: { side: 'right', delay: true, color: '#059669' } };
export const Demo: Story = { decorators: [], render: () => <div className='w-96'><CursorDemo /></div> };
