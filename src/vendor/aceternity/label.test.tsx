// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from './label';

describe('Aceternity/Label (vendored, unmodified)', () => {
  it('labels its control', () => {
    render(
      <>
        <Label htmlFor='e'>Email</Label>
        <input id='e' />
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });
});
