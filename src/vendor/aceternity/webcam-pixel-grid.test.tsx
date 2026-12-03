// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas, stubDeniedCamera } from '../../../tests/vendor-stubs';
import WebcamPixelGrid, { WebcamPixelGrid as Named } from './webcam-pixel-grid';

beforeEach(() => {
  stubCanvas();
  stubAnimationFrame();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/WebcamPixelGrid (vendored, unmodified)', () => {
  it('exports the same component as its default', () => {
    expect(WebcamPixelGrid).toBe(Named);
  });

  it('explains a denied camera, can be minimised, and retries on request', async () => {
    stubDeniedCamera();
    const onWebcamError = vi.fn();
    render(<WebcamPixelGrid onWebcamError={onWebcamError} />);
    expect(await screen.findByText('Camera access needed')).toBeInTheDocument();
    expect(onWebcamError).toHaveBeenCalledWith(expect.objectContaining({ message: 'denied' }));

    fireEvent.click(screen.getAllByRole('button')[0]);
    const reopen = await screen.findByTitle('Camera access required');
    fireEvent.click(reopen);
    fireEvent.click(await screen.findByRole('button', { name: /Enable Camera/ }));
    await waitFor(() => expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledTimes(2));
  });

  it('streams a granted camera into its video and stops it on unmount', async () => {
    const stop = vi.fn();
    // happy-dom only accepts a real MediaStream as a video's srcObject.
    const stream = Object.assign(new MediaStream(), { getTracks: () => [{ stop }] });
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: vi.fn().mockResolvedValue(stream) } });
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const onWebcamReady = vi.fn();
    const { unmount } = render(<WebcamPixelGrid onWebcamReady={onWebcamReady} className='wpg-x' />);
    await waitFor(() => expect(onWebcamReady).toHaveBeenCalled());
    expect(screen.queryByText('Camera access needed')).not.toBeInTheDocument();
    unmount();
    expect(stop).toHaveBeenCalled();
  });
});
