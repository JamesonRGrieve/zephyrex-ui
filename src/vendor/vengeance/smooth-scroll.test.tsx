// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SmoothScroll } from './smooth-scroll';

const lenis = vi.hoisted(() => ({ instances: 0, raf: vi.fn(), destroy: vi.fn() }));

vi.mock('lenis', () => ({
  default: vi.fn(function Lenis(this: { raf: typeof lenis.raf; destroy: typeof lenis.destroy }) {
    lenis.instances += 1;
    this.raf = lenis.raf;
    this.destroy = lenis.destroy;
  }),
}));

describe('Vengeance UI/SmoothScroll (vendored, unmodified)', () => {
  let queuedFrames: FrameRequestCallback[];

  beforeEach(() => {
    lenis.instances = 0;
    lenis.raf.mockClear();
    lenis.destroy.mockClear();
    queuedFrames = [];
    vi.stubGlobal(
      'requestAnimationFrame',
      vi.fn((cb: FrameRequestCallback) => {
        queuedFrames.push(cb);
        return queuedFrames.length;
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.classList.remove('loading');
  });

  it('renders its children and drops the body loading class', () => {
    document.body.classList.add('loading');
    render(
      <SmoothScroll>
        <p>page content</p>
      </SmoothScroll>,
    );
    expect(screen.getByText('page content')).toBeInTheDocument();
    expect(document.body).not.toHaveClass('loading');
    expect(lenis.instances).toBe(1);
  });

  it('drives Lenis from a requestAnimationFrame loop', () => {
    render(<SmoothScroll>x</SmoothScroll>);
    expect(queuedFrames).toHaveLength(1);
    queuedFrames[0]?.(120);
    expect(lenis.raf).toHaveBeenCalledWith(120);
    // each frame queues the next one
    expect(queuedFrames).toHaveLength(2);
    queuedFrames[1]?.(136);
    expect(lenis.raf).toHaveBeenLastCalledWith(136);
  });

  it('destroys the Lenis instance on unmount', () => {
    const { unmount } = render(<SmoothScroll>x</SmoothScroll>);
    expect(lenis.destroy).not.toHaveBeenCalled();
    unmount();
    expect(lenis.destroy).toHaveBeenCalledTimes(1);
  });
});
