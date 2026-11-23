// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Android } from './android';

describe('Magic UI/Android (vendored, unmodified)', () => {
  it('renders an svg sized to the width/height props', () => {
    const { container } = render(<Android width={400} height={800} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('width', '400');
    expect(svg).toHaveAttribute('height', '800');
    expect(svg).toHaveAttribute('viewBox', '0 0 400 800');
  });

  it('omits the screenshot image and video when no sources are given', () => {
    const { container } = render(<Android />);
    expect(container.querySelector('image')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
  });

  it('renders a screenshot <image> when src is provided', () => {
    const { container } = render(<Android src='/shot.png' />);
    const image = container.querySelector('image');
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute('href', '/shot.png');
  });

  it('renders an autoplaying <video> when videoSrc is provided', () => {
    const { container } = render(<Android videoSrc='/clip.mp4' />);
    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute('src', '/clip.mp4');
  });

  it('forwards arbitrary svg props to the root', () => {
    const { container } = render(<Android className='custom-frame' data-testid='droid' />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('custom-frame');
    expect(svg).toHaveAttribute('data-testid', 'droid');
  });
});
