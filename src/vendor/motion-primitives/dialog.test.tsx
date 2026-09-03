// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog';

function Basic() {
  return (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog heading</DialogTitle>
          <DialogDescription>Dialog body copy</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

describe('Motion Primitives/Dialog (vendored, unmodified)', () => {
  it('renders the trigger and keeps content closed initially', () => {
    render(<Basic />);
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
    expect(screen.queryByText('Dialog heading')).not.toBeInTheDocument();
  });

  it('portals the content into the document when the trigger is clicked', () => {
    render(<Basic />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByText('Dialog heading')).toBeInTheDocument();
    expect(screen.getByText('Dialog body copy')).toBeInTheDocument();
  });

  it('exposes an accessible modal dialog with labelling wired up', () => {
    render(<Basic />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog).toBeTruthy();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    const title = screen.getByText('Dialog heading');
    expect(dialog.getAttribute('aria-labelledby')).toBe(title.id);
  });

  it('renders open on first paint when defaultOpen is set', () => {
    render(
      <Dialog defaultOpen>
        <DialogTrigger>Trigger</DialogTrigger>
        <DialogContent>
          <DialogTitle>Preopened</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByText('Preopened')).toBeInTheDocument();
  });
});
