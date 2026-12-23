// SPDX-License-Identifier: AGPL-3.0-or-later
import type * as Fiber from '@react-three/fiber';
import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Globe3D } from './3d-globe';

// WebGL cannot run under happy-dom: replace the R3F canvas with a probe that records its props.
vi.mock('@react-three/fiber', async (importOriginal) => ({
  ...(await importOriginal<typeof Fiber>()),
  Canvas: ({ camera, style, dpr }: { camera: { position: number[]; fov: number }; style: { background: string }; dpr: number[]; children: ReactNode }) => (
    <div data-testid='r3f-canvas' data-camera={JSON.stringify(camera)} data-dpr={JSON.stringify(dpr)} style={style} />
  ),
}));

const readCamera = () => JSON.parse(screen.getByTestId('r3f-canvas').dataset.camera as string) as { position: number[]; fov: number };

describe('Aceternity/Globe3D (vendored, unmodified)', () => {
  it('frames the default globe from 3.5 radii away on a transparent canvas', () => {
    const { container } = render(<Globe3D className='g-x' />);
    expect(container.firstElementChild).toHaveClass('g-x', 'h-[500px]');
    expect(readCamera()).toMatchObject({ fov: 45, position: [0, 0, 7] });
    expect(screen.getByTestId('r3f-canvas').dataset.dpr).toBe('[1,2]');
    expect(screen.getByTestId('r3f-canvas').style.background).toBe('transparent');
  });

  it('merges a partial config over the defaults', () => {
    render(<Globe3D config={{ radius: 4, backgroundColor: 'black' }} />);
    expect(readCamera().position).toEqual([0, 0, 14]);
    expect(screen.getByTestId('r3f-canvas').style.background).toBe('black');
  });
});
