// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { LightLines } from './light-lines';

const lights = (c: HTMLElement) => [...c.querySelectorAll<SVGPathElement>('.lights .light')];

describe('Vengeance UI/LightLines (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('draws 17 static lines and 17 lights in the given colours and opacities', () => {
    stubIntersectionObserver();
    const { container } = render(
      <LightLines lineColor='red' lightColor='blue' linesOpacity={0.2} lightsOpacity={0.5} className='extra' />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('extra');
    expect(container.querySelectorAll('.lines .line')).toHaveLength(17);
    expect(lights(container)).toHaveLength(17);
    expect((container.querySelector('.lines') as SVGGElement).style.opacity).toBe('0.2');
    expect((container.querySelector('.lights') as SVGGElement).style.opacity).toBe('0.5');
    expect((container.querySelector('.line') as SVGRectElement).style.fill).toBe('red');
    expect(lights(container)[0]?.style.fill).toBe('blue');
  });

  it('paints the background gradient and overlays children', () => {
    stubIntersectionObserver();
    const { container } = render(
      <LightLines gradientFrom='#000000' gradientTo='#ffffff'>
        <h2>Overlay</h2>
      </LightLines>,
    );
    expect((container.firstElementChild as HTMLElement).getAttribute('style')).toContain('#ffffff');
    expect(screen.getByRole('heading', { name: 'Overlay' }).parentElement).toHaveClass('z-10');
  });

  it('only moves the lights while the container is on screen', () => {
    const { container, unmount } = render(<LightLines />);
    // no IntersectionObserver stub reporting yet: happy-dom never reports, so nothing moves
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(lights(container).every((l) => l.style.transform === '')).toBe(true);
    unmount();

    stubIntersectionObserver();
    const { container: visible } = render(<LightLines />);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    const moved = lights(visible).map((l) => l.style.transform);
    expect(moved.every((t) => /^translateY\(-?[\d.]+px\)$/.test(t))).toBe(true);
  });

  it('cancels its frame loop and disconnects the observer when unmounted', () => {
    stubIntersectionObserver();
    const disconnect = vi.spyOn(IntersectionObserver.prototype, 'disconnect');
    const { unmount } = render(<LightLines />);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    expect(disconnect).toHaveBeenCalled();
  });
});
