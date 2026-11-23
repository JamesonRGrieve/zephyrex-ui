// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SmoothCursor } from './smooth-cursor';

const stubPointer = (fine: boolean): void => {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: fine,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as MediaQueryList,
  );
};

describe('Magic UI/SmoothCursor (vendored, unmodified)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.style.cursor = '';
  });

  it('renders nothing without a fine, hovering pointer', () => {
    stubPointer(false);
    const { container } = render(<SmoothCursor />);
    expect(container.firstChild).toBeNull();
    expect(document.body.style.cursor).toBe('');
  });

  it('replaces the native cursor on a desktop pointer', () => {
    stubPointer(true);
    const { container } = render(<SmoothCursor />);
    expect(container.querySelector('svg')).not.toBeNull();
    expect(document.body.style.cursor).toBe('none');
  });

  it('renders a custom cursor', () => {
    stubPointer(true);
    render(<SmoothCursor cursor={<span>dot</span>} />);
    expect(screen.getByText('dot')).toBeInTheDocument();
  });

  it('restores the native cursor and its listener on unmount', () => {
    stubPointer(true);
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<SmoothCursor />);
    unmount();
    expect(document.body.style.cursor).toBe('auto');
    expect(remove).toHaveBeenCalledWith('pointermove', expect.any(Function));
  });
});
