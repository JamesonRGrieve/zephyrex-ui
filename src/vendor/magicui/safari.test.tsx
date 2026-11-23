// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Safari } from './safari';

const root = (container: HTMLElement): HTMLElement => container.firstElementChild as HTMLElement;

describe('Magic UI/Safari (vendored, unmodified)', () => {
  it('keeps the browser-window aspect ratio', () => {
    const { container } = render(<Safari />);
    expect(root(container).style.aspectRatio).toMatch(/1203\s*\/\s*753/);
  });

  it('shows the url in the address bar', () => {
    render(<Safari url='example.com' />);
    expect(screen.getByText('example.com')).toBeInTheDocument();
  });

  it('shows a screenshot behind the punched-out viewport', () => {
    const { container } = render(<Safari imageSrc='/shot.png' />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/shot.png');
    expect(container.querySelector('[mask="url(#safariPunch)"]')).not.toBeNull();
  });

  it('prefers a video over an image', () => {
    const { container } = render(<Safari imageSrc='/shot.png' videoSrc='/clip.mp4' />);
    expect(container.querySelector('video')?.getAttribute('src')).toBe('/clip.mp4');
    expect(container.querySelector('img')).toBeNull();
  });

  it('draws fewer toolbar icons in simple mode', () => {
    const full = render(<Safari />).container.querySelectorAll('path').length;
    const simple = render(<Safari mode='simple' />).container.querySelectorAll('path').length;
    expect(simple).toBeLessThan(full / 2);
  });
});
