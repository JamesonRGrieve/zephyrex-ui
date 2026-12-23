// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ResearchBentoGrid } from './research-bento-grid';

const pressed = () => screen.getAllByRole('button', { pressed: true }).map((b) => b.getAttribute('aria-label') ?? b.textContent);

describe('Vengeance UI/ResearchBentoGrid (vendored, unmodified)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the three panels with the default copy, brands and price', () => {
    render(<ResearchBentoGrid autoPlay={false} className='extra' />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'One team for your entire stack',
      'Senior execution.Predictable cost.',
      'Build on your terms.Pause at any time.',
    ]);
    expect(screen.getAllByRole('button', { name: /^Select / }).map((b) => b.getAttribute('aria-label'))).toEqual([
      'Select Vercel',
      'Select GitHub',
      'Select Supabase',
      'Select Cloudflare',
      'Select Docker',
    ]);
    expect(pressed()).toEqual(['Select GitHub']);
    expect(screen.getByText('$32,000')).toBeInTheDocument();
    expect(screen.getByText('Between releases? Pause your workspace and resume when the next sprint is ready.')).toBeInTheDocument();
  }, 30_000); // the first render builds every tile grid and took 7.3s on a 4-core lane

  it('selects a brand on click and reports it', () => {
    const onSelectedBrandChange = vi.fn();
    render(<ResearchBentoGrid autoPlay={false} onSelectedBrandChange={onSelectedBrandChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Select Docker' }));
    expect(onSelectedBrandChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole('button', { name: 'Select Docker' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggles pause and swaps the description', () => {
    const onPausedChange = vi.fn();
    render(<ResearchBentoGrid autoPlay={false} onPausedChange={onPausedChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(onPausedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Resume' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Your workspace is paused. Resume whenever the next feature is ready to move.')).toBeInTheDocument();
  });

  it('keeps controlled values and only reports requests', () => {
    const onPausedChange = vi.fn();
    const onSelectedBrandChange = vi.fn();
    render(
      <ResearchBentoGrid
        autoPlay={false}
        paused
        selectedBrand={0}
        onPausedChange={onPausedChange}
        onSelectedBrandChange={onSelectedBrandChange}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    fireEvent.click(screen.getByRole('button', { name: 'Select Supabase' }));
    expect(onPausedChange).toHaveBeenCalledWith(false);
    expect(onSelectedBrandChange).toHaveBeenCalledWith(2);
    expect(pressed()).toEqual(['Select Vercel', 'Resume']);
  });

  it('rotates brands on autoplay', () => {
    vi.useFakeTimers();
    const onSelectedBrandChange = vi.fn();
    render(<ResearchBentoGrid brandRotationInterval={1000} onSelectedBrandChange={onSelectedBrandChange} />);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(onSelectedBrandChange).toHaveBeenCalledWith(2);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(onSelectedBrandChange).toHaveBeenLastCalledWith(3);
  });

  it('accepts custom copy, currency and locale, and refuses an empty brand list', () => {
    render(
      <ResearchBentoGrid autoPlay={false} copy={{ showcaseTitle: 'Our stack' }} previousPrice={5000} currency='EUR' locale='de-DE' />,
    );
    expect(screen.getByRole('heading', { name: 'Our stack' })).toBeInTheDocument();
    expect(screen.getByText(/5\.000\s€/)).toBeInTheDocument();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ResearchBentoGrid brands={[]} />)).toThrow('ResearchBentoGrid requires at least one brand.');
  });
});
