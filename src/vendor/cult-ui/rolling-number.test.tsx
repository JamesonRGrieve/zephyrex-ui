// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RollingNumber } from './rolling-number';

describe('Cult UI/RollingNumber (vendored, unmodified)', () => {
  it('shows the formatted starting value', () => {
    render(<RollingNumber value={1234} />);
    expect(screen.getByText((1234).toLocaleString())).toBeInTheDocument();
  });

  it('uses a custom format and precision', () => {
    render(<RollingNumber value={3.14159} precision={2} format={(n) => `~${n}`} />);
    expect(screen.getByText('~3.14')).toBeInTheDocument();
  });

  it('calls onAnimationStart when the value changes and settles on the new value', async () => {
    const onStart = vi.fn();
    const { rerender } = render(<RollingNumber value={1} format={(n) => `n=${n}`} onAnimationStart={onStart} />);
    expect(onStart).toHaveBeenCalledTimes(1);
    rerender(<RollingNumber value={5} format={(n) => `n=${n}`} onAnimationStart={onStart} />);
    expect(onStart).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(screen.getByText('n=5')).toBeInTheDocument());
  });
});
