// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Iphone } from './iphone';

const root = (container: HTMLElement): HTMLElement => container.firstElementChild as HTMLElement;

describe('Magic UI/Iphone (vendored, unmodified)', () => {
  it('keeps the phone aspect ratio', () => {
    const { container } = render(<Iphone />);
    expect(root(container).style.aspectRatio).toMatch(/433\s*\/\s*882/);
  });

  it('renders the frame without media and without a screen mask', () => {
    const { container } = render(<Iphone />);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('g[mask]')).toBeNull();
  });

  it('shows a screenshot behind the punched-out screen', () => {
    const { container } = render(<Iphone src='/shot.png' />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/shot.png');
    expect(container.querySelector('g[mask]')?.getAttribute('mask')).toBe('url(#screenPunch)');
  });

  it('prefers a muted, looping video over an image', () => {
    const { container } = render(<Iphone src='/shot.png' videoSrc='/clip.mp4' />);
    const video = container.querySelector('video') as HTMLVideoElement;
    expect(video.getAttribute('src')).toBe('/clip.mp4');
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(container.querySelector('img')).toBeNull();
  });

  it('merges a className and forwards props', () => {
    const { container } = render(<Iphone className='phone-x' data-testid='ph' />);
    expect(root(container)).toHaveClass('phone-x');
    expect(root(container).dataset.testid).toBe('ph');
  });
});
