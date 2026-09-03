// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ToolbarExpandable from './toolbar-expandable';

describe('Motion Primitives/ToolbarExpandable (vendored, unmodified)', () => {
  it('renders the four collapsed navigation buttons', () => {
    render(<ToolbarExpandable />);
    expect(screen.getAllByRole('button')).toHaveLength(4);
    expect(screen.getByRole('button', { name: 'User' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Messages' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Documents' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Wallet' })).toBeInTheDocument();
  });

  it('keeps panel content collapsed until a button is clicked', () => {
    render(<ToolbarExpandable />);
    expect(screen.queryByText('You have 3 new messages.')).not.toBeInTheDocument();
  });

  it('expands the matching panel content when a button is clicked', () => {
    render(<ToolbarExpandable />);
    fireEvent.click(screen.getByRole('button', { name: 'Messages' }));
    expect(screen.getByText('You have 3 new messages.')).toBeInTheDocument();
  });
});
