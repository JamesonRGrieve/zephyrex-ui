// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './spinner';

describe('shadcn/Spinner (vendored, unmodified)', () => {
  it('announces itself as a loading status', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toHaveAccessibleName(/loading/i);
  });

  it('merges a className', () => {
    render(<Spinner className='spin-x' />);
    expect(screen.getByRole('status')).toHaveClass('spin-x');
  });
});
