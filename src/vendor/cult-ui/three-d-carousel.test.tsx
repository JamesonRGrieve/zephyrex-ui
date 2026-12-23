// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';
import { double } from '../../../tests/vendor-stubs';
import ThreeDPhotoCarousel, { useMediaQuery } from './three-d-carousel';

describe('Cult UI/ThreeDPhotoCarousel (vendored, unmodified)', () => {
  let log: MockInstance<typeof console.log>;
  beforeEach(() => {
    log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('lays fourteen photos around a cylinder', () => {
    render(<ThreeDPhotoCarousel />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(14);
    expect(images[0]).toHaveAttribute('src', 'https://picsum.photos/200/300?night');
    const face = images[1].parentElement as HTMLElement;
    expect(face.style.transform).toContain(`rotateY(${360 / 14}deg)`);
    expect(face.style.width).toBe('128.571429px');
    expect(log).toHaveBeenCalledWith('Cards loaded:', expect.any(Array));
  });

  it('opens a clicked photo in an overlay', () => {
    render(<ThreeDPhotoCarousel />);
    fireEvent.click(screen.getAllByRole('img')[2].parentElement as HTMLElement);
    expect(screen.getAllByRole('img')).toHaveLength(15);
    const overlay = document.querySelector('.fixed.inset-0') as HTMLElement;
    expect(overlay.querySelector('img')).toHaveAttribute('src', 'https://picsum.photos/200/300?sky');
    // Clicking the overlay closes it; its shared-layout exit never settles under
    // happy-dom, so the removal is left to the story.
    expect(() => fireEvent.click(overlay)).not.toThrow();
  });

  it('answers media queries and follows their changes', () => {
    const listeners: Array<() => void> = [];
    let matches = false;
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        double<MediaQueryList>({
          get matches() {
            return matches;
          },
          media: query,
          addEventListener: (_: string, fn: () => void) => listeners.push(fn),
          removeEventListener: vi.fn(),
        }),
    );
    const { result } = renderHook(() => useMediaQuery('(max-width: 640px)'));
    expect(result.current).toBe(false);
    matches = true;
    act(() => listeners.forEach((fn) => fn()));
    expect(result.current).toBe(true);
    expect(renderHook(() => useMediaQuery('(max-width: 640px)', { initializeWithValue: false, defaultValue: true })).result.current).toBe(true);
  });
});
