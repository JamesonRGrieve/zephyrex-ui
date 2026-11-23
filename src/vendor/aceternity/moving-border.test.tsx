// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './moving-border';

describe('Aceternity/MovingBorder (vendored, unmodified)', () => {
  it('renders a button with a moving border and runs onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Move</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Move' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders as another element', () => {
    render(
      <Button as='a' href='/x'>
        Link
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Link' })).toHaveAttribute('href', '/x');
  });
});
