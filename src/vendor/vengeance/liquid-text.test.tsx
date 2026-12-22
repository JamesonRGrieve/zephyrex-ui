// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { LiquidText } from './liquid-text';

// happy-dom has no WebGL; a stand-in renderer records what the component asks of it.
const gl = vi.hoisted(() => ({ fail: false, instances: [] as Array<Record<string, unknown>> }));

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();
  class FakeRenderer {
    domElement = document.createElement('canvas');
    renderLists = { dispose: vi.fn() };
    render = vi.fn();
    dispose = vi.fn();
    forceContextLoss = vi.fn();
    setClearColor = vi.fn();
    setPixelRatio = vi.fn();
    setSize = vi.fn();
    constructor() {
      if (gl.fail) {
        throw new Error('no WebGL');
      }
      gl.instances.push(this as unknown as Record<string, unknown>);
    }
  }
  return { ...actual, WebGLRenderer: FakeRenderer };
});

const renderer = () => gl.instances.at(-1) as Record<string, ReturnType<typeof vi.fn> & { dispose: ReturnType<typeof vi.fn> }>;

describe('Vengeance UI/LiquidText (vendored, unmodified)', () => {
  beforeEach(() => {
    gl.fail = false;
    gl.instances.length = 0;
    vi.useFakeTimers();
    stubAnimationFrame();
    stubCanvas();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
    document.documentElement.classList.remove('dark');
  });

  it('falls back to plain text when WebGL is unavailable', () => {
    gl.fail = true;
    const { container, unmount } = render(<LiquidText text='Hello there' className='extra' />);
    expect(container.firstElementChild).toHaveClass('extra', 'h-[600px]');
    expect(screen.getByText('Hello there')).toHaveClass('text-5xl');
    unmount();
    expect(screen.queryByText('Hello there')).toBeNull();
  });

  it('mounts a WebGL canvas and keeps rendering frames', () => {
    const { container } = render(<LiquidText />);
    const r = renderer();
    expect(container.querySelector('canvas')).toBe(r.domElement);
    expect(r.setClearColor).toHaveBeenCalledWith(0x000000, 0);
    const frames = r.render.mock.calls.length;
    act(() => vi.advanceTimersByTime(64));
    expect(r.render.mock.calls.length).toBeGreaterThan(frames);
  });

  it('redraws its text texture when the page switches theme', async () => {
    const dispose = vi.spyOn(THREE.CanvasTexture.prototype, 'dispose');
    render(<LiquidText />);
    dispose.mockClear();
    document.documentElement.classList.add('dark');
    await act(async () => {
      await Promise.resolve();
    });
    expect(dispose).toHaveBeenCalledTimes(1);
  });

  it('ignores theme switches when given a fixed colour', async () => {
    const dispose = vi.spyOn(THREE.CanvasTexture.prototype, 'dispose');
    render(<LiquidText color='#ff0000' />);
    dispose.mockClear();
    document.documentElement.classList.add('dark');
    await act(async () => {
      await Promise.resolve();
    });
    expect(dispose).not.toHaveBeenCalled();
  });

  it('tracks the pointer without throwing and tears everything down on unmount', () => {
    const { container, unmount } = render(<LiquidText />);
    const host = container.firstElementChild as HTMLElement;
    fireEvent.pointerMove(host, { clientX: 10, clientY: 10 });
    const r = renderer();
    unmount();
    expect(host.querySelector('canvas')).toBeNull();
    expect(r.dispose).toHaveBeenCalled();
    expect(r.forceContextLoss).toHaveBeenCalled();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    const frames = r.render.mock.calls.length;
    act(() => vi.advanceTimersByTime(64));
    expect(r.render.mock.calls.length).toBe(frames);
  });
});
