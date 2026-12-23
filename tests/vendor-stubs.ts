// SPDX-License-Identifier: AGPL-3.0-or-later
// Browser boundaries happy-dom does not implement, stubbed for the vendored
// components' behaviour tests. Real rendering is validated in Storybook.
import { type Mock, vi } from 'vitest';

/**
 * A test double: an object that implements only the members the code under test reads, typed as the full
 * interface it stands in for (a MediaQueryList, a 2D context, a Window). The one named place such a cast is made.
 */
export const double = <T extends object>(members: object): T => members as T;

/** What any context method returns: enough to pass for ImageData, TextMetrics or a CanvasGradient. */
const imageDataLike = () => ({ data: new Uint8ClampedArray(4), width: 1, height: 1, addColorStop: () => undefined });

/**
 * A context that accepts any call or assignment (2D canvas or WebGL). Methods are plain
 * functions, so render loops do not pile up call records; only the methods named in
 * `watch` are stable mocks that tests can inspect or re-implement.
 */
const permissiveContext = (watch: readonly string[]): Record<string, Mock> => {
  const watched = new Map(watch.map((name) => [name, vi.fn(imageDataLike)]));
  return new Proxy({} as Record<string, Mock>, {
    get: (_target, key) => {
      if (key === 'canvas') {
        return document.createElement('canvas');
      }
      return (typeof key === 'string' && watched.get(key)) || imageDataLike;
    },
    set: () => true,
  });
};

/** Give every canvas one shared permissive 2D and WebGL context; returns it so tests can watch the named methods. */
export function stubCanvas(watch: readonly string[] = []): Record<string, Mock> {
  const context = permissiveContext(watch);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
    () => context as unknown as CanvasRenderingContext2D,
  );
  return context;
}

/** Make every `new Image()` load (or fail) as soon as its src is set, with the given natural size. */
export function stubImageLoad(outcome: 'load' | 'error', size = 8): void {
  vi.stubGlobal(
    'Image',
    class {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      crossOrigin = '';
      width = size;
      height = size;
      naturalWidth = size;
      naturalHeight = size;
      complete = false;
      private source = '';
      get src(): string {
        return this.source;
      }
      set src(value: string) {
        this.source = value;
        setTimeout(() => {
          this.complete = true;
          (outcome === 'load' ? this.onload : this.onerror)?.();
        }, 0);
      }
      decode(): Promise<void> {
        return outcome === 'load' ? Promise.resolve() : Promise.reject(new Error('decode failed'));
      }
    },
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

/** Report every observed element at the given size, as a laid-out page would. */
export function stubResizeObserver(width: number, height: number): void {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      private readonly callback: ResizeObserverCallback;
      constructor(callback: ResizeObserverCallback) {
        this.callback = callback;
      }
      observe(target: Element): void {
        setTimeout(() => {
          this.callback([{ target, contentRect: { width, height } } as ResizeObserverEntry], this as never);
        }, 0);
      }
      unobserve(): void {}
      disconnect(): void {}
    },
  );
}

/** Frames queued by stubAnimationFrame and not yet run; restoreStubs drops them. */
const pendingFrames = new Set<number>();

/**
 * Run rAF callbacks with a performance.now() timestamp, as browsers do. Each frame is
 * tracked so restoreStubs can cancel it: a render loop unmounted after the stub is
 * restored would otherwise cancel through the real API, leaving its timeout to fire
 * after the test environment is torn down ("requestAnimationFrame is not defined").
 */
export function stubAnimationFrame(): void {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    const id = window.setTimeout(() => {
      pendingFrames.delete(id);
      cb(performance.now());
    }, 16);
    pendingFrames.add(id);
    return id;
  });
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
    pendingFrames.delete(id);
    window.clearTimeout(id);
  });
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
  for (const id of pendingFrames) {
    window.clearTimeout(id);
  }
  pendingFrames.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
}
