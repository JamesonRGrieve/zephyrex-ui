// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { Reorder } from 'motion/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import DefaultList, { type Item, SortableListItem } from './sortable-list';

const START: Item[] = [
  { id: 1, text: 'Alpha', checked: false, description: '' },
  { id: 2, text: 'Beta', checked: false, description: '' },
];

function Harness({ onDrag = () => undefined }: { onDrag?: () => void }) {
  const [items, setItems] = useState(START);
  const toggle = (id: number) => setItems((list) => list.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)));
  return (
    <>
      <output>{items.map((item) => item.id).join(',')}</output>
      <DefaultList
        items={items}
        setItems={setItems}
        onCompleteItem={toggle}
        renderItem={(item, order, onComplete, onRemove) => (
          <SortableListItem
            key={item.id}
            item={item}
            order={order}
            onCompleteItem={onComplete}
            onRemoveItem={onRemove}
            handleDrag={onDrag}
            renderExtra={(i) => <small>extra-{i.id}</small>}
          />
        )}
      />
    </>
  );
}

describe('Cult UI/SortableList (vendored, unmodified)', () => {
  it('numbers each item and renders its extra content', () => {
    render(<Harness />);
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('extra-1')).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox', { name: 'Mark to delete' })).toHaveLength(2);
  });

  it('marks an item for deletion and removes it from the list state', () => {
    render(<Harness />);
    fireEvent.click(screen.getAllByRole('checkbox', { name: 'Mark to delete' })[0]);
    expect(screen.getByText('Delete')).toHaveClass('text-red-400');
    fireEvent.click(document.querySelector('svg.lucide-trash')?.closest('button') as HTMLButtonElement);
    expect(screen.getByRole('status')).toHaveTextContent('2');
  });

  it('starts a drag from the handle', () => {
    const onDrag = vi.fn();
    render(<Harness onDrag={onDrag} />);
    const handle = document.querySelector('[style*="touch-action: none"]') as HTMLElement;
    fireEvent.pointerDown(handle, { clientX: 1, clientY: 1 });
    expect(onDrag).toHaveBeenCalledOnce();
  });

  it('hides the row content while expanded', () => {
    const item: Item = { id: 9, text: 'Hidden', checked: false, description: '' };
    render(
      <Reorder.Group axis='y' values={[item]} onReorder={vi.fn()}>
        <SortableListItem item={item} order={0} isExpanded onCompleteItem={vi.fn()} onRemoveItem={vi.fn()} handleDrag={vi.fn()} renderExtra={() => <p>Editor</p>} />
      </Reorder.Group>,
    );
    expect(screen.queryByText('Hidden')).toBeNull();
    expect(screen.getByText('Editor')).toBeInTheDocument();
  });
});
