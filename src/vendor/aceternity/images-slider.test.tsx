// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ImagesSlider } from './images-slider';
import { sampleImage } from './samples.fixture';

describe('Aceternity/ImagesSlider (vendored, unmodified)', () => {
  // happy-dom never loads images; fire onload once a src is set, as a browser would.
  beforeEach(() => {
    vi.stubGlobal(
      'Image',
      class {
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        set src(_value: string) {
          setTimeout(() => this.onload?.(), 0);
        }
      },
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows its overlay content once the images load', async () => {
    render(
      <ImagesSlider images={[sampleImage(0), sampleImage(1)]} autoplay={false}>
        <p>overlay</p>
      </ImagesSlider>,
    );
    expect(await screen.findByText('overlay')).toBeInTheDocument();
  });
});
