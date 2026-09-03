// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ToolbarDynamic from './toolbar-dynamic';

describe('Motion Primitives/ToolbarDynamic (vendored, unmodified)', () => {
  it('renders a disabled profile button and an enabled search button in the collapsed state', () => {
    render(<ToolbarDynamic />);
    expect(screen.getByRole('button', { name: 'User profile' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Search notes' })).toBeEnabled();
    expect(screen.queryByPlaceholderText('Search notes')).not.toBeInTheDocument();
  });

  it('expands to a search input when the search button is clicked', () => {
    render(<ToolbarDynamic />);
    fireEvent.click(screen.getByRole('button', { name: 'Search notes' }));
    expect(screen.getByPlaceholderText('Search notes')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument();
  });

  it('collapses again when the back button is clicked', () => {
    render(<ToolbarDynamic />);
    fireEvent.click(screen.getByRole('button', { name: 'Search notes' }));
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.queryByPlaceholderText('Search notes')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'User profile' })).toBeInTheDocument();
  });
});
