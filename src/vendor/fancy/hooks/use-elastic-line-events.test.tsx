// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useElasticLineEvents } from './use-elastic-line-events';

const sizedSvg = (): SVGSVGElement => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.getBoundingClientRect = () => ({ width: 100, height: 100, left: 0, top: 0, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) });
  return svg;
};

describe('Fancy/useElasticLineEvents (vendored, unmodified)', () => {
  it('pulls the control point 2.2x away from a horizontal line', () => {
    const ref = { current: sizedSvg() };
    const { result } = renderHook(() => useElasticLineEvents(ref, false, 10, 100));
    act(() => {
      fireEvent.mouseMove(window, { clientX: 50, clientY: 52 });
    });
    expect(result.current.isGrabbed).toBe(true);
    expect(result.current.controlPoint.x).toBe(50);
    expect(result.current.controlPoint.y).toBeCloseTo(54.4);
  });

  it('releases once the pointer leaves the container', () => {
    const ref = { current: sizedSvg() };
    const { result } = renderHook(() => useElasticLineEvents(ref, false, 10, 100));
    act(() => {
      fireEvent.mouseMove(window, { clientX: 50, clientY: 52 });
    });
    act(() => {
      fireEvent.mouseMove(window, { clientX: 50, clientY: 500 });
    });
    expect(result.current.isGrabbed).toBe(false);
  });

  it('bends sideways for a vertical line', () => {
    const ref = { current: sizedSvg() };
    const { result } = renderHook(() => useElasticLineEvents(ref, true, 10, 100));
    act(() => {
      fireEvent.mouseMove(window, { clientX: 55, clientY: 30 });
    });
    expect(result.current.controlPoint.x).toBeCloseTo(61);
    expect(result.current.controlPoint.y).toBe(30);
  });
});
