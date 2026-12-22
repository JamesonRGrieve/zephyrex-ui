// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AuroraHero } from './aurora-hero';

describe('Vengeance UI/AuroraHero (vendored, unmodified)', () => {
  it('renders the default title, mirrored into data-text for the glass layer', () => {
    render(<AuroraHero />);
    const title = screen.getByRole('heading', { level: 1, name: 'An awesome title' });
    expect(title).toHaveAttribute('data-text', 'An awesome title');
    expect(title).toHaveClass('h1-scalingSize');
  });

  it('renders a custom title and forwards section props and classes', () => {
    render(<AuroraHero title='Northern lights' id='hero' aria-label='Hero' className='h-80' />);
    const section = screen.getByRole('region', { name: 'Hero' });
    expect(section).toHaveAttribute('id', 'hero');
    expect(section).toHaveClass('aurora-hero-wrapper', 'h-80');
    expect(screen.getByRole('heading', { name: 'Northern lights' })).toHaveAttribute('data-text', 'Northern lights');
  });

  it('ships the fluted-glass displacement filter its content layer references', () => {
    const { container } = render(<AuroraHero />);
    const filter = container.querySelector('filter#fluted');
    expect(filter).not.toBeNull();
    expect(filter?.querySelector('feDisplacementMap, fedisplacementmap')).not.toBeNull();
    const href = filter?.querySelector('feImage, feimage')?.getAttribute('href') ?? '';
    expect(href.startsWith('data:image/svg+xml,')).toBe(true);
    expect(decodeURIComponent(href)).toContain("radialGradient id='yellow'");
    const css = container.querySelector('style')?.textContent ?? '';
    expect(css).toContain('url(#fluted)');
    expect(css).toContain('@keyframes smoothBg');
  });
});
