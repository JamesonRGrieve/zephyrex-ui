// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Alert, AlertDescription, AlertTitle } from './alert';

describe('shadcn/Alert (vendored, unmodified)', () => {
  it('exposes the alert role', () => {
    render(<Alert>Heads up</Alert>);
    expect(screen.getByRole('alert')).toHaveTextContent('Heads up');
  });

  it('applies the destructive variant', () => {
    render(<Alert variant='destructive'>Broken</Alert>);
    expect(screen.getByRole('alert').className).toContain('text-destructive');
  });

  it('composes title and description', () => {
    render(
      <Alert>
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>A new version is ready.</AlertDescription>
      </Alert>,
    );
    expect(screen.getByText('Update available')).toBeInTheDocument();
    expect(screen.getByText('A new version is ready.')).toBeInTheDocument();
  });
});
