// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import Gravity, { type GravityRef, MatterBody } from './cursor-attractor-and-gravity';

// happy-dom has no 2D canvas; Matter.js's renderer only needs a context it can
// call and assign to. Stub the canvas boundary, as for the WebGL components.
beforeAll(() => {
  const context = new Proxy({}, { get: () => vi.fn(), set: () => true });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => context as CanvasRenderingContext2D);
});
afterAll(() => {
  vi.restoreAllMocks();
});

describe('Fancy/CursorAttractorGravity (vendored, unmodified)', () => {
  it('renders its bodies inside the scene', () => {
    render(
      <Gravity autoStart={false} className='scene-x'>
        <MatterBody x='10%' y='10%'>
          <span>falling</span>
        </MatterBody>
      </Gravity>,
    );
    expect(screen.getByText('falling')).toBeInTheDocument();
    expect(document.querySelector('.scene-x')).not.toBeNull();
  });

  it('starts, stops and resets through its ref, and unmounts cleanly', () => {
    const ref = createRef<GravityRef>();
    const { unmount } = render(
      <Gravity ref={ref} autoStart={false}>
        <MatterBody>
          <span>x</span>
        </MatterBody>
      </Gravity>,
    );
    expect(() =>
      act(() => {
        ref.current?.start();
        ref.current?.stop();
        ref.current?.reset();
      }),
    ).not.toThrow();
    expect(() => unmount()).not.toThrow();
  });
});
