// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Fancy DragElements (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import DragElements from './drag-elements';

const meta: Meta<typeof DragElements> = {
  title: 'Fancy/DragElements',
  component: DragElements,
  tags: ['autodocs'],
  argTypes: { dragMomentum: { control: 'boolean' }, selectedOnTop: { control: 'boolean' } },
  args: { dragMomentum: false, selectedOnTop: true },
  render: (args) => (
    <div className='h-72 w-full rounded-lg border'>
      <DragElements {...args}>
        {['#7c3aed', '#ec4899', '#f59e0b'].map((c) => (
          <div key={c} className='absolute size-24 rounded-xl' style={{ background: c, left: 40, top: 40 }} />
        ))}
      </DragElements>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof DragElements>;

export const Default: Story = {};
