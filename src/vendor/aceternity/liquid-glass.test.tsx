// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs } from '../../../tests/vendor-stubs';
import { LiquidGlass } from './liquid-glass';

afterEach(() => {
  restoreStubs();
});

const root = () => screen.getByTestId('glass');

describe('Aceternity/LiquidGlass (vendored, unmodified)', () => {
  it('falls back to a plain frosted blur on Safari, which cannot refract SVG backdrops', async () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15');
    render(<LiquidGlass data-testid='glass' className='lg-x' radius={12}>Glass</LiquidGlass>);
    await vi.waitFor(() => expect(root()).toHaveClass('bg-white/70'));
    expect(root()).toHaveClass('lg-x');
    expect(root().style.backdropFilter).toBe('blur(20px) saturate(1.4)');
    expect(root().style.borderRadius).toBe('12px');
    expect(root()).toHaveAttribute('data-refract', 'false');
  });

  it('turns opaque when the user prefers reduced transparency', async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    render(<LiquidGlass data-testid='glass'>Glass</LiquidGlass>);
    await vi.waitFor(() => expect(root()).toHaveClass('bg-white'));
    expect(root().style.backdropFilter).toBe('none');
  });

  it('tints and blurs while the refraction map is pending', () => {
    render(<LiquidGlass data-testid='glass' tint={0.3}>Glass</LiquidGlass>);
    expect(root().style.backgroundColor).toBe('rgb(255 255 255 / 0.3)');
    expect(root().style.backdropFilter).toBe('blur(10px) saturate(1.6) brightness(1.04)');
  });

  it('wraps children in a content div when given a content class', () => {
    render(<LiquidGlass contentClassName='inner-x'><span>Glass</span></LiquidGlass>);
    expect(screen.getByText('Glass').parentElement).toHaveClass('inner-x');
  });
});
