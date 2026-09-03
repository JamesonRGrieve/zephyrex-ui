// SPDX-License-Identifier: AGPL-3.0-or-later
// Behavior tests for the vendored shadcn/ui Button (MIT), unmodified.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';

describe('shadcn/Button (vendored, unmodified)', () => {
  it('renders its label', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('applies the default variant', () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole('button').className).toContain('bg-primary');
  });

  it('applies a chosen variant and size', () => {
    render(
      <Button variant='destructive' size='lg'>
        Delete
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button.className).toContain('bg-destructive');
    expect(button.className).toContain('h-10');
  });

  it('fires onClick, and not when disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
    rerender(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders as its child element when asChild', () => {
    render(
      <Button asChild>
        <a href='/docs'>Docs</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toBeInTheDocument();
  });
});
