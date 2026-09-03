// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Disclosure, DisclosureContent, DisclosureTrigger } from './disclosure';

function Basic({ open = false }: { open?: boolean }) {
  return (
    <Disclosure open={open}>
      <DisclosureTrigger>
        <button type='button'>Toggle</button>
      </DisclosureTrigger>
      <DisclosureContent>
        <div>Revealed content</div>
      </DisclosureContent>
    </Disclosure>
  );
}

describe('Motion Primitives/Disclosure (vendored, unmodified)', () => {
  it('keeps content hidden while closed', () => {
    render(<Basic />);
    expect(screen.getByText('Toggle')).toBeInTheDocument();
    expect(screen.queryByText('Revealed content')).not.toBeInTheDocument();
  });

  it('reveals content when the trigger is clicked', () => {
    render(<Basic />);
    fireEvent.click(screen.getByText('Toggle'));
    expect(screen.getByText('Revealed content')).toBeInTheDocument();
  });

  it('exposes the trigger with button semantics and aria-expanded', () => {
    render(<Basic />);
    const trigger = screen.getByText('Toggle');
    expect(trigger).toHaveAttribute('role', 'button');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('renders expanded when the open prop starts true', () => {
    render(<Basic open />);
    expect(screen.getByText('Revealed content')).toBeInTheDocument();
  });
});
