// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GooeySearch } from './gooey-search';

const fruit = ['Apple', 'Apricot', 'Banana', 'Blackberry', 'Cherry', 'Grape', 'Grapefruit'];

const open = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
  return screen.getByRole('textbox', { name: 'Search input' });
};

describe('Vengeance UI/GooeySearch (vendored, unmodified)', () => {
  it('starts as a labelled button and morphs into a focused input', () => {
    render(<GooeySearch items={fruit} buttonLabel='Find fruit' placeholder='Fruit…' className='mt-4' />);
    expect(screen.getByText('Find fruit')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    const input = open();
    expect(input).toHaveAttribute('placeholder', 'Fruit…');
    expect(input).toHaveFocus();
    expect(screen.queryByRole('button', { name: 'Open search' })).not.toBeInTheDocument();
  });

  it('filters the local items case-insensitively after the debounce', async () => {
    render(<GooeySearch items={fruit} debounceMs={10} />);
    fireEvent.change(open(), { target: { value: 'ap' } });
    const listbox = screen.getByRole('listbox', { name: 'Search results' });
    await waitFor(() =>
      expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Apple', 'Apricot', 'Grape', 'Grapefruit']),
    );
    expect(listbox).toBeInTheDocument();
  });

  it('caps the results and reports a pick by click or Enter', async () => {
    const onSelect = vi.fn();
    render(<GooeySearch items={fruit} debounceMs={10} maxResults={2} onSelect={onSelect} />);
    fireEvent.change(open(), { target: { value: 'a' } });
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(2));
    const [first, second] = screen.getAllByRole('option') as [HTMLElement, HTMLElement];
    fireEvent.click(first);
    fireEvent.keyDown(second, { key: 'Enter' });
    fireEvent.keyDown(second, { key: 'a' });
    expect(onSelect.mock.calls).toEqual([['Apple'], ['Apricot']]);
  });

  it('uses onSearch instead of the local items, and clears when the query empties', async () => {
    const onSearch = vi.fn(async (q: string) => {
      await Promise.resolve();
      return [`${q} one`, `${q} two`];
    });
    render(<GooeySearch items={fruit} onSearch={onSearch} debounceMs={10} />);
    const input = open();
    fireEvent.change(input, { target: { value: 'zen' } });
    await waitFor(() => expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['zen one', 'zen two']));
    expect(onSearch).toHaveBeenCalledWith('zen');
    fireEvent.change(input, { target: { value: '' } });
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0));
  });
});
