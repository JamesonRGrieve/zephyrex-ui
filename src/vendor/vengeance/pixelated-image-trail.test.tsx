// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubImageLoad } from '../../../tests/vendor-stubs';
import { PixelatedImageTrail } from './pixelated-image-trail';

// stable references: the trail's effects key on these
const IMAGES = ['/a.jpg', '/b.jpg'];
const CONFIG = { imageLifespan: 500, outDuration: 100, staggerOut: 10 };

const setup = () => {
  const utils = render(
    <PixelatedImageTrail
      images={IMAGES}
      config={CONFIG}
      slices={3}
      spawnThreshold={10}
      smoothing={1}
      imageSize={100}
      className='extra'
    />,
  );
  const trail = utils.container.firstElementChild as HTMLElement;
  act(() => {
    vi.advanceTimersByTime(1);
  }); // let the images load
  return { ...utils, trail };
};

const pointerTo = (trail: HTMLElement, x: number) => {
  fireEvent.pointerMove(trail, { clientX: x, clientY: 0 });
  act(() => {
    vi.advanceTimersByTime(16);
  });
};

const imageOf = (tile: Element) => (tile.firstElementChild?.firstElementChild as HTMLElement).style.backgroundImage;

describe('Vengeance UI/PixelatedImageTrail (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubImageLoad('load');
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('is a decorative, empty overlay until the pointer moves', () => {
    const { trail } = setup();
    expect(trail).toHaveAttribute('aria-hidden', 'true');
    expect(trail).toHaveClass('absolute', 'extra');
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(trail.children).toHaveLength(0);
  });

  it('drops a sliced tile once the pointer travels past the threshold, cycling the images', () => {
    const { trail } = setup();
    pointerTo(trail, 0);
    expect(trail.children).toHaveLength(0);
    pointerTo(trail, 50);
    expect(trail.children).toHaveLength(1);

    const tile = trail.children[0] as HTMLElement;
    expect(tile.style.width).toBe('100px');
    expect(tile.children).toHaveLength(3);
    expect(imageOf(tile)).toContain('/a.jpg');

    // the next frame opens each slice from its centre line to full width
    act(() => {
      vi.advanceTimersByTime(16);
    });
    expect((tile.children[0] as HTMLElement).style.clipPath).toContain('100% 0%');

    pointerTo(trail, 120);
    expect(trail.children).toHaveLength(2);
    expect(imageOf(trail.children[1] as Element)).toContain('/b.jpg');
  });

  it('fades each tile out after its lifespan and then removes it', () => {
    const { trail } = setup();
    pointerTo(trail, 0);
    pointerTo(trail, 50);
    const tile = trail.children[0] as HTMLElement;
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(tile.style.opacity).toBe('0');
    expect(trail.children).toHaveLength(1);
    // outDuration 100ms + the widest slice stagger (1 × 10ms)
    act(() => {
      vi.advanceTimersByTime(110);
    });
    expect(trail.children).toHaveLength(0);
  });

  it('stops spawning when the pointer leaves', () => {
    const { trail } = setup();
    pointerTo(trail, 0);
    fireEvent.pointerLeave(trail);
    fireEvent.pointerMove(trail, { clientX: 300, clientY: 0 });
    act(() => {
      vi.advanceTimersByTime(16);
    });
    // the first move after leaving re-anchors instead of spawning
    expect(trail.children).toHaveLength(0);
  });
});
