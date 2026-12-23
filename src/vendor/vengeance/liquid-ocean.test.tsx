// SPDX-License-Identifier: AGPL-3.0-or-later
import type * as Fiber from '@react-three/fiber';
import { act, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import { LiquidOcean } from './liquid-ocean';

// happy-dom has no WebGL: the Canvas stand-in records its own props and the scene props it was handed.
vi.mock('@react-three/fiber', async (importOriginal) => ({
  ...(await importOriginal<typeof Fiber>()),
  Canvas: ({
    frameloop,
    camera,
    dpr,
    children,
  }: {
    frameloop: string;
    camera: { position: number[]; fov: number };
    dpr: number;
    children: ReactElement<Record<string, unknown>>;
  }) => (
    <div
      data-testid='r3f-canvas'
      data-frameloop={frameloop}
      data-camera={JSON.stringify(camera)}
      data-dpr={dpr}
      data-scene={JSON.stringify(children.props)}
    />
  ),
}));

const canvas = () => screen.getByTestId('r3f-canvas');
const scene = () => JSON.parse(canvas().dataset.scene as string) as Record<string, unknown>;

describe('Vengeance UI/LiquidOcean (vendored, unmodified)', () => {
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('builds the default pink ocean scene, idle until it is on screen', () => {
    render(<LiquidOcean />);
    expect(canvas()).toHaveAttribute('data-frameloop', 'never');
    expect(JSON.parse(canvas().dataset.camera as string)).toEqual({ position: [0, 2, 10], fov: 20 });
    expect(scene()).toMatchObject({
      backgroundColor: 0x000000,
      accentColor: 0xf00589,
      showGrid: true,
      showBoats: true,
      boatCount: 5,
      showWireframe: true,
      oceanOpacity: 0.85,
      // a coarse mesh while hidden
      oceanFragments: 5,
    });
  });

  it('starts the frame loop and the full mesh once visible', () => {
    vi.useFakeTimers();
    stubIntersectionObserver();
    render(<LiquidOcean oceanFragments={40} />);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(canvas()).toHaveAttribute('data-frameloop', 'always');
    expect(scene().oceanFragments).toBe(40);
  });

  it('passes its tuning props to the scene and overlays children', () => {
    const { container } = render(
      <LiquidOcean
        className='extra'
        accentColor={0x00ffcc}
        fov={35}
        showGrid={false}
        showBoats={false}
        boatCount={9}
        waveAmplitude={0.5}
        rotationSpeed={0.01}
      >
        <h1>Deep water</h1>
      </LiquidOcean>,
    );
    expect(container.firstElementChild).toHaveClass('extra', 'cursor-crosshair');
    expect(JSON.parse(canvas().dataset.camera as string).fov).toBe(35);
    expect(scene()).toMatchObject({
      accentColor: 0x00ffcc,
      showGrid: false,
      showBoats: false,
      boatCount: 9,
      waveAmplitude: 0.5,
      rotationSpeed: 0.01,
    });
    expect(screen.getByRole('heading', { name: 'Deep water' }).parentElement).toHaveClass('pointer-events-none');
  });
});
