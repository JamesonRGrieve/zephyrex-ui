// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WordRotate } from './word-rotate';

describe('Magic UI/WordRotate (vendored, unmodified)', () => {
  it('shows the first word as a heading', () => {
    render(<WordRotate words={['alpha', 'beta']} />);
    expect(screen.getByRole('heading', { name: 'alpha' })).toBeInTheDocument();
  });

  it('advances to the next word once the duration and exit animation finish', async () => {
    render(<WordRotate words={['alpha', 'beta']} duration={50} motionProps={{ transition: { duration: 0 } }} />);
    expect(await screen.findByText('beta', {}, { timeout: 2000 })).toBeInTheDocument();
  });

  it('merges a className onto the heading', () => {
    render(<WordRotate words={['alpha']} className='word-x' />);
    expect(screen.getByRole('heading')).toHaveClass('word-x');
  });

  it('clears its interval on unmount', () => {
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<WordRotate words={['alpha', 'beta']} />);
    unmount();
    expect(clear).toHaveBeenCalled();
    clear.mockRestore();
  });
});
