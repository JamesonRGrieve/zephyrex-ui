// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge';

describe('shadcn/Badge (vendored, unmodified)', () => {
  it('renders its label', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies the default variant classes', () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText('Default').className).toContain('bg-primary');
  });

  it('applies a chosen variant', () => {
    render(<Badge variant='destructive'>Error</Badge>);
    expect(screen.getByText('Error').className).toContain('bg-destructive');
  });
});
