// SPDX-License-Identifier: AGPL-3.0-or-later
// Storybook for the vendored Cult UI SortableList (MIT), unmodified.
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import { type Item, SortableList, SortableListItem } from './sortable-list';

const START: Item[] = [
  { id: 1, text: 'Write the brief', checked: false, description: 'One page.' },
  { id: 2, text: 'Collect references', checked: false, description: 'Five examples.' },
  { id: 3, text: 'Draft the layout', checked: false, description: 'Grid first.' },
];

function Demo() {
  const [items, setItems] = useState(START);
  const toggle = (id: number) => setItems((list) => list.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)));
  return (
    <div className='w-[420px] rounded-2xl bg-neutral-900 p-4'>
      <SortableList
        items={items}
        setItems={setItems}
        onCompleteItem={toggle}
        renderItem={(item, order, onComplete, onRemove) => (
          <SortableListItem key={item.id} item={item} order={order} onCompleteItem={onComplete} onRemoveItem={onRemove} handleDrag={() => undefined} className='my-2' />
        )}
      />
    </div>
  );
}

const meta: Meta<typeof SortableList> = {
  title: 'Cult UI/SortableList',
  component: SortableList,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof SortableList>;

export const Default: Story = {
  render: () => <Demo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getAllByRole('checkbox', { name: 'Mark to delete' })[0]);
    await expect(await canvas.findByText('Delete')).toBeInTheDocument();
  },
};
