// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame } from '../../../tests/vendor-stubs';
import GenerateAnything from './tabs-illustration-vercel';

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });
const isActive = (title: string) => screen.getByText(title).style.color === 'var(--ga-fg)';
// The tab's countdown bar is the innermost div of its button.
const countdown = (title: string) =>
  [...screen.getByRole('button', { name: new RegExp(title) }).querySelectorAll('div')].at(-1)?.style.width;
const imageProgress = (container: HTMLElement) =>
  [...container.querySelectorAll('div')].find((div) => div.style.transition === 'width 80ms linear')?.style.width;

describe('Cult UI/TabsIllustrationVercel (vendored, unmodified)', () => {
  // The panels and the tab cycle run on rAF, setInterval and Date.now; all three run on the fake clock.
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
    stubAnimationFrame();
  });
  afterEach(() => {
    restoreStubs();
    vi.useRealTimers();
  });

  it('lists the three tabs under its heading, with Text open', () => {
    const { container } = render(<GenerateAnything />);
    expect(screen.getByRole('heading', { level: 2, name: 'Generate anything' })).toBeInTheDocument();
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Text', 'Image', 'VideoNew']);
    expect(isActive('Text')).toBe(true);
    expect(isActive('Image')).toBe(false);
    expect(screen.getByText(/Access the latest from every major model lab/).parentElement).toHaveStyle({ maxHeight: '120px' });
    // React writes a numeric 0 as the bare string "0", so compare the length, not the text.
    expect(Number.parseFloat((screen.getByText(/Generate and edit with best-in-class/).parentElement as HTMLElement).style.maxHeight)).toBe(0);
    expect(container.querySelector('[data-generate-anything]')).not.toBeNull();
  });

  it('types the text answer two characters per tick, with a cursor while typing', () => {
    const { container } = render(<GenerateAnything />);
    advance(160);
    const answer = [...container.querySelectorAll('p')].find((p) => p.textContent?.startsWith('Vercel'));
    expect(answer?.firstChild?.textContent).toBe('Vercel is a cloud pl');
    expect(answer?.querySelector('span')).not.toBeNull();
    // The whole answer is typed in about 3.4 s, before the tab moves on at 6 s.
    advance(4000);
    expect(answer?.textContent).toMatch(/from preview to production\.$/);
    expect(answer?.querySelector('span')).toBeNull();
  });

  it('switches to a clicked tab, restarting its countdown and panel', () => {
    const { container } = render(<GenerateAnything />);
    advance(3000);
    expect(countdown('Text')).toMatch(/^5\d(\.\d+)?%$/);
    fireEvent.click(screen.getByRole('button', { name: 'Image' }));
    expect(isActive('Image')).toBe(true);
    expect(countdown('Image')).toBe('100%');
    expect(countdown('Text')).toBe('0%');
    expect(imageProgress(container)).toBeDefined();
    advance(4000);
    expect(imageProgress(container)).toMatch(/^(49|50)(\.\d+)?%$/);
    fireEvent.click(screen.getByRole('button', { name: 'Image' }));
    expect(isActive('Image')).toBe(true);
  });

  it('plays the video panel on a 12 second timeline', () => {
    render(<GenerateAnything />);
    fireEvent.click(screen.getByRole('button', { name: /Video/ }));
    expect(screen.getByText('0:12')).toBeInTheDocument();
    advance(3000);
    expect(screen.getByText(/^0:0[23]$/)).toBeInTheDocument();
  });

  it('moves on to the next tab every six seconds and wraps around', () => {
    render(<GenerateAnything features={[
      { id: 'text', title: 'Write', description: 'Draft copy.' },
      { id: 'image', title: 'Draw', description: 'Sketch it.', badge: 'Beta' },
    ]} title='Make something' />);
    expect(screen.getByRole('heading', { name: 'Make something' })).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    advance(6100);
    expect(isActive('Draw')).toBe(true);
    advance(6100);
    expect(isActive('Write')).toBe(true);
  });

  it('stops its frame loop on unmount', () => {
    const { unmount } = render(<GenerateAnything />);
    advance(100);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
