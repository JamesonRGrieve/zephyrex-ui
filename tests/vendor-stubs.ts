// SPDX-License-Identifier: AGPL-3.0-or-later
// Browser boundaries happy-dom does not implement, stubbed for the vendored
// components' behaviour tests. Real rendering is validated in Storybook.
import { vi } from 'vitest';

/** A context that accepts any call or assignment (2D canvas or WebGL). */
const permissiveContext = (): object =>
  new Proxy(
    {},
    {
      get: (_target, key) => {
        if (key === 'canvas') {
          return document.createElement('canvas');
        }
        return vi.fn(() => ({ data: new Uint8ClampedArray(4), width: 1, height: 1 }));
      },
      set: () => true,
    },
  );

/** Give every canvas a permissive 2D and WebGL context. */
export function stubCanvas(): void {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    () => permissiveContext() as CanvasRenderingContext2D,
  );
}

/** Report every observed element as in view, as a visible page would. */
export function stubIntersectionObserver(): void {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      private readonly callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
      }
      observe(target: Element): void {
        // Real observers report asynchronously, after the caller has registered.
        setTimeout(() => {
          this.callback(
            [{ isIntersecting: true, intersectionRatio: 1, target } as IntersectionObserverEntry],
            this as never,
          );
        }, 0);
      }
      unobserve(): void {}
      disconnect(): void {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    },
  );
}

/** Run rAF callbacks with a performance.now() timestamp, as browsers do. */
export function stubAnimationFrame(): void {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => window.setTimeout(() => cb(performance.now()), 16));
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => window.clearTimeout(id));
}

/** A camera that never grants a stream (the component's denied path). */
export function stubDeniedCamera(): void {
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: { getUserMedia: vi.fn().mockRejectedValue(new Error('denied')) },
  });
}

/** Undo every stub above. */
export function restoreStubs(): void {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
}
