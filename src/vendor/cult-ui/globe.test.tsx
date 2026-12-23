// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import createGlobe from 'cobe';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { double, restoreStubs, stubAnimationFrame, stubIntersectionObserver } from '../../../tests/vendor-stubs';
import HeroDefault, {
  DefaultShowcaseGlobe,
  getShowcaseArcs,
  getShowcaseMarkers,
  MarketingHeroGlobe,
  showcaseConfigs,
  showcaseDefaultArcs,
  showcaseDefaultMarkers,
  showcases,
} from './globe';

// cobe draws through WebGL, which happy-dom lacks: stand in for its globe handle.
const cobe = vi.hoisted(() => ({ update: vi.fn(), destroy: vi.fn(), theme: { resolvedTheme: 'light' } }));
vi.mock('cobe', () => ({ default: vi.fn(() => ({ update: cobe.update, destroy: cobe.destroy })) }));
vi.mock('next-themes', () => ({ useTheme: () => cobe.theme }));

const lastOptions = () => double<Record<string, unknown>>(vi.mocked(createGlobe).mock.calls.at(-1)?.[1] ?? {});

describe('Cult UI/Globe (vendored, unmodified)', () => {
  beforeEach(() => {
    cobe.theme = { resolvedTheme: 'light' };
    vi.mocked(createGlobe).mockReset();
    vi.mocked(createGlobe).mockImplementation(() => ({ update: cobe.update, destroy: cobe.destroy }) as never);
    cobe.update.mockClear();
    cobe.destroy.mockClear();
    stubAnimationFrame();
    stubIntersectionObserver();
  });
  afterEach(restoreStubs);

  it('builds a hero with an accessible title, headline, subtitle and globe', () => {
    const { container } = render(<HeroDefault subtitle='Spin it.' className='hero' />);
    expect(HeroDefault).toBe(MarketingHeroGlobe);
    const section = container.querySelector('section') as HTMLElement;
    expect(section).toHaveAttribute('data-slot', 'marketing-hero-globe');
    expect(section).toHaveClass('hero');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cult Pro — Sections you can ship today.');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Cult\s*Pro\s*Sections\s*you\s*can\s*ship\s*today\./);
    expect(screen.getByText('From the registry · globe hero')).toBeInTheDocument();
    expect(screen.getByText('Spin it.')).toBeInTheDocument();
    // The hero hides the globe's own centred title, so only the screen-reader heading is an h1.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(container.querySelector('[data-slot="default-showcase-globe"]')).not.toBeNull();
  });

  it('can drop the eyebrow and take its own screen-reader title', () => {
    render(<MarketingHeroGlobe hideEyebrow srTitle='Globe demo' />);
    expect(screen.queryByText('From the registry · globe hero')).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Globe demo' })).toBeInTheDocument();
  });

  it('starts a light cobe globe once in view, spins it each frame, and destroys it on unmount', async () => {
    const { container, unmount } = render(<DefaultShowcaseGlobe globeSize={300} title='ORBIT' orbitPhrase='Hi · ' />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect([canvas.width, canvas.height]).toEqual([600, 600]);
    expect(screen.getByRole('heading', { level: 1, name: 'ORBIT' })).toBeInTheDocument();
    expect(container.querySelector('textPath')?.textContent).toBe('Hi · '.repeat(12));
    await waitFor(() => expect(createGlobe).toHaveBeenCalledWith(canvas, expect.any(Object)));
    expect(lastOptions()).toMatchObject({ width: 600, height: 600, dark: 0, opacity: 0.72, baseColor: [1, 1, 1] });
    expect(lastOptions().markers).toEqual(getShowcaseMarkers('default', 0.025));
    await waitFor(() => expect(cobe.update).toHaveBeenCalledWith(expect.objectContaining({ width: 600, height: 600 })));
    unmount();
    expect(cobe.destroy).toHaveBeenCalled();
  });

  it('switches to the dark globe under a dark theme', async () => {
    cobe.theme = { resolvedTheme: 'dark' };
    render(<DefaultShowcaseGlobe />);
    await waitFor(() => expect(createGlobe).toHaveBeenCalled());
    expect(lastOptions()).toMatchObject({ dark: 1, opacity: 0.88, mapBrightness: 6.8 });
  });

  it('grabs on drag and releases on pointer up', () => {
    const { container } = render(<DefaultShowcaseGlobe hideCenterTitle />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    expect(screen.queryByRole('heading')).toBeNull();
    fireEvent.pointerDown(canvas, { clientX: 10, clientY: 10 });
    expect(canvas.style.cursor).toBe('grabbing');
    fireEvent.pointerMove(window, { clientX: 70, clientY: 20 });
    fireEvent.pointerUp(window);
    expect(canvas.style.cursor).toBe('grab');
  });

  it('labels every default marker and arc', () => {
    render(<DefaultShowcaseGlobe />);
    for (const { label } of [...showcaseDefaultMarkers, ...showcaseDefaultArcs]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it('exposes showcase data: a config per showcase, sized markers and arcs', () => {
    for (const { key } of showcases) {
      expect(showcaseConfigs[key]).toBeDefined();
      expect(getShowcaseMarkers(key, 0.5).every((m) => m.size === 0.5)).toBe(true);
    }
    expect(getShowcaseMarkers('default', 1)[0]).toEqual({ id: 'default-sf', location: [37.7595, -122.4367], size: 1 });
    expect(getShowcaseArcs('default')[0]).toEqual({ id: 'default-sf-tokyo', from: [37.7595, -122.4367], to: [35.6762, 139.6503] });
    expect(getShowcaseArcs('flights').length).toBeGreaterThan(0);
    expect(getShowcaseArcs('cdn').length).toBeGreaterThan(0);
    expect(getShowcaseArcs('pulse')).toEqual([]);
    expect(getShowcaseMarkers('nope' as never, 1)).toEqual([]);
  });
});
