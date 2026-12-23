// SPDX-License-Identifier: AGPL-3.0-or-later
import type * as Fiber from '@react-three/fiber';
import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ModelViewer } from './model-viewer';

// happy-dom has no WebGL: the Canvas stand-in records the camera and skips the scene.
vi.mock('@react-three/fiber', async (importOriginal) => ({
  ...(await importOriginal<typeof Fiber>()),
  Canvas: ({ camera }: { camera: { position: number[]; fov: number }; children: ReactNode }) => (
    <div data-testid='r3f-canvas' data-camera={JSON.stringify(camera)} />
  ),
}));

const viewer = () => screen.getByLabelText('3D model viewer. Use arrow keys to rotate.');

describe('Vengeance UI/ModelViewer (vendored, unmodified)', () => {
  it('is a focusable, labelled viewport around the 3D canvas', () => {
    render(<ModelViewer className='extra' />);
    expect(viewer()).toHaveAttribute('tabindex', '0');
    expect(viewer()).toHaveClass('h-[400px]', 'extra');
    expect(JSON.parse(screen.getByTestId('r3f-canvas').dataset.camera as string)).toEqual({
      position: [3, 2, 5],
      fov: 45,
    });
  });

  it.each(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'])('claims %s so the page does not scroll', (key) => {
    render(<ModelViewer />);
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    viewer().dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('leaves every other key to the page', () => {
    render(<ModelViewer />);
    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    viewer().dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});
