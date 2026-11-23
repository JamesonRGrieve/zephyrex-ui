// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './command';

const renderCommand = (onSelect = vi.fn()) =>
  render(
    <Command>
      <CommandInput placeholder='Search' />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading='Apps'>
          <CommandItem onSelect={onSelect}>Calendar</CommandItem>
          <CommandItem>Calculator</CommandItem>
          <CommandItem>Mail</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>,
  );

describe('shadcn/Command (vendored, unmodified)', () => {
  it('filters options as the user types', async () => {
    renderCommand();
    expect(screen.getAllByRole('option')).toHaveLength(3);
    await userEvent.type(screen.getByRole('combobox'), 'cal');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Calendar', 'Calculator']);
  });

  it('shows the empty state when nothing matches', async () => {
    renderCommand();
    await userEvent.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.getByText('No results.')).toBeInTheDocument();
  });

  it('selects an option with Enter', async () => {
    const onSelect = vi.fn();
    renderCommand(onSelect);
    await userEvent.type(screen.getByRole('combobox'), 'calendar{Enter}');
    expect(onSelect).toHaveBeenCalledOnce();
  });
});
