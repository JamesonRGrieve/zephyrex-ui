// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BackgroundImageTexture } from './bg-image-texture';

describe('Cult UI/BackgroundImageTexture (vendored, unmodified)', () => {
  it('layers the default texture under its children', () => {
    const { container } = render(<BackgroundImageTexture className='box'>Body</BackgroundImageTexture>);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('relative', 'box');
    const texture = root.querySelector('[aria-hidden="true"]') as HTMLElement;
    expect(texture.style.backgroundImage).toContain('/textures/fabric-of-squares.png');
    expect(texture.style.opacity).toBe('0.5');
    expect(screen.getByText('Body')).toHaveClass('relative');
  });

  it('switches variant and opacity', () => {
    const { container } = render(<BackgroundImageTexture variant='groovepaper' opacity={0.2} />);
    const texture = container.querySelector('[aria-hidden="true"]') as HTMLElement;
    expect(texture.style.backgroundImage).toContain('groovepaper.png');
    expect(texture.style.opacity).toBe('0.2');
  });

  it('draws no texture or child wrapper for variant none without children', () => {
    const { container } = render(<BackgroundImageTexture variant='none' />);
    expect((container.firstElementChild as HTMLElement).children).toHaveLength(0);
  });
});
