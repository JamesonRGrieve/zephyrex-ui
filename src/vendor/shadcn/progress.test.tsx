// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Progress } from './progress';

describe('shadcn/Progress (vendored, unmodified)', () => {
  it('exposes the progressbar role', () => {
    render(<Progress value={40} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('translates the indicator to reflect the value', () => {
    render(<Progress value={100} />);
    const indicator = screen.getByRole('progressbar').querySelector<HTMLElement>('div');
    expect(indicator?.style.transform).toBe('translateX(-0%)');
  });
});
