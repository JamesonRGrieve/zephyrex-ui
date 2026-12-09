// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AnalyticsHeroDefault, {
  ANALYTICS_HERO_CHART_DATA,
  ANALYTICS_HERO_ICONS,
  ANALYTICS_HERO_SOURCES,
  ANALYTICS_HERO_STOPS,
  AnalyticsHero,
  AnalyticsHeroChart,
  AnalyticsHeroGridLines,
  getAnalyticsHeroColor,
} from './marketing-hero-analytics';

const slot = (container: HTMLElement, name: string) => container.querySelector<HTMLElement>(`[data-slot="analytics-hero-${name}"]`);
const pointRadii = (container: HTMLElement) =>
  [...container.querySelectorAll('svg[data-slot="analytics-hero-chart"] circle[r="4"], svg[data-slot="analytics-hero-chart"] circle[r="6"]')].map(
    (circle) => circle.getAttribute('r'),
  );
// The section and the chart frame both measure 960 x 560 from the page origin.
const hoverAt = (container: HTMLElement, clientX: number) =>
  fireEvent.mouseMove(slot(container, 'chart') as HTMLElement, { clientX });

describe('Cult UI/MarketingHeroAnalytics (vendored, unmodified)', () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 960,
      height: 560,
    } as DOMRect);
  });
  afterEach(() => vi.restoreAllMocks());

  it('lays out the copy, chart, logs and top sources, then fades them in', async () => {
    const { container } = render(<AnalyticsHero className='extra' />);
    const section = container.querySelector('section[data-slot="analytics-hero"]');
    expect(section).toHaveClass('extra');
    expect(screen.getByRole('heading', { level: 1, name: 'Understand production from the inside out.' })).toBeInTheDocument();
    expect(screen.getByText(/Vercel is the mission control/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Deploy Now' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Get a Demo' })).toBeInTheDocument();
    expect(screen.getByTitle('Visitors chart')).toBeInTheDocument();
    expect(pointRadii(container)).toHaveLength(ANALYTICS_HERO_CHART_DATA.length);
    expect(slot(container, 'chart-frame')?.style.opacity).toBe('0');
    await waitFor(() => expect(slot(container, 'chart-frame')?.style.opacity).toBe('1'));
    await waitFor(() => expect(slot(container, 'top-sources')?.style.opacity).toBe('1'));
    expect(slot(container, 'app-logs')?.style.opacity).toBe('1');
    expect(screen.getByText('App Logs')).toBeInTheDocument();
    expect(screen.getByText('13:39')).toBeInTheDocument();
    expect(screen.getAllByText('M')).toHaveLength(2);
    expect(screen.getAllByText('ƒe')).toHaveLength(2);
  });

  it('ranks the top sources with bars scaled to the busiest one', () => {
    const { container } = render(<AnalyticsHero />);
    const rows = [...container.querySelectorAll<HTMLElement>('[data-slot="analytics-hero-top-sources-row"]')];
    expect(rows).toHaveLength(ANALYTICS_HERO_SOURCES.length);
    const [google, vercel] = rows;
    expect(google).toHaveTextContent(`google.com${(259_010).toLocaleString()}`);
    expect((google?.firstElementChild as HTMLElement).style.width).toBe('100%');
    expect(Number.parseFloat((vercel?.firstElementChild as HTMLElement).style.width)).toBeCloseTo((132_821 / 259_010) * 100);
    expect(google?.querySelector('[data-slot="analytics-hero-icon-google"]')).not.toBeNull();
    expect(rows.at(-1)?.querySelector('[data-slot="analytics-hero-icon-github"]')).not.toBeNull();
  });

  it('marks the hovered hour with a line, a bigger point and a tooltip, and clears it on leave', () => {
    const { container } = render(<AnalyticsHero />);
    expect(slot(container, 'tooltip')).toBeNull();
    hoverAt(container, 480);
    expect(slot(container, 'hover-line')?.style.left).toBe('480px');
    const tooltip = slot(container, 'tooltip') as HTMLElement;
    expect(tooltip).toHaveTextContent(`Visitors${(752_640).toLocaleString()}Fri May 10 12pm - 1pm`);
    expect(tooltip.style.left).toBe('492px');
    expect(pointRadii(container).filter((r) => r === '6')).toHaveLength(1);
    expect(container.querySelector('[id$="-hover-clip"] rect')).toHaveAttribute('width', '480');
    fireEvent.mouseLeave(slot(container, 'chart') as HTMLElement);
    expect(slot(container, 'tooltip')).toBeNull();
    expect(slot(container, 'hover-line')).toBeNull();
  });

  it('flips the tooltip left near the right edge and clamps the pointer to the chart', () => {
    const { container } = render(<AnalyticsHero />);
    hoverAt(container, 5000);
    const tooltip = slot(container, 'tooltip') as HTMLElement;
    expect(tooltip).toHaveTextContent('Fri May 10 6pm - 7pm');
    expect(tooltip.style.left).toBe('750px');
    expect(Number.parseFloat(tooltip.style.top)).toBeCloseTo(72);
    hoverAt(container, -50);
    expect(slot(container, 'tooltip')).toHaveTextContent('Fri May 10 6am - 7am');
  });

  it('takes its own copy, data, sources and logs', () => {
    const { container } = render(
      <AnalyticsHeroDefault
        title='Live traffic'
        description='Every request.'
        deployLabel='Start'
        demoLabel='Talk'
        data={[
          { label: 'Mon', value: 10 },
          { label: 'Tue', value: 20 },
        ]}
        sources={[{ name: 'linear.app', visitors: 5, icon: 'linear' }]}
        logs={[{ time: '09:12', rt: 'fe', method: 'POST', status: 201, path: '/api/signup' }]}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Live traffic' })).toBeInTheDocument();
    expect(screen.getByText('Every request.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Talk' })).toBeInTheDocument();
    expect(screen.getByText('/api/signup')).toBeInTheDocument();
    expect(screen.getByText('201')).toBeInTheDocument();
    expect(screen.getByText('linear.app')).toBeInTheDocument();
    expect(container.querySelector('svg[data-slot="analytics-hero-chart"] path[fill="none"]')).toHaveAttribute('d', 'M0 300 L960 60');
  });

  it('draws evenly spaced grid lines with corner crosshairs', () => {
    const { container } = render(<AnalyticsHeroGridLines cols={4} rows={2} className='grid-x' />);
    const grid = slot(container, 'grid-lines') as HTMLElement;
    expect(grid).toHaveClass('grid-x');
    const lines = [...grid.children].filter((child) => child.getAttribute('data-slot') === null) as HTMLElement[];
    expect(lines.map((line) => line.style.left || line.style.top)).toEqual([
      '0.0000%',
      '25.0000%',
      '50.0000%',
      '75.0000%',
      '100.0000%',
      '0.0000%',
      '50.0000%',
      '100.0000%',
    ]);
    expect(container.querySelectorAll('[data-slot="analytics-hero-crosshair"]')).toHaveLength(2);
  });

  it('colours points along its gradient stops and exposes one icon per source key', () => {
    expect(getAnalyticsHeroColor(0)).toBe('#FF975C');
    expect(getAnalyticsHeroColor(99)).toBe(ANALYTICS_HERO_STOPS.at(-1));
    const { container } = render(
      <svg>
        {Object.entries(ANALYTICS_HERO_ICONS).map(([key, Icon]) => (
          <Icon key={key} />
        ))}
      </svg>,
    );
    for (const key of Object.keys(ANALYTICS_HERO_ICONS)) {
      expect(container.querySelector(`[data-slot="analytics-hero-icon-${key}"]`)).toHaveAttribute('aria-hidden', 'true');
    }
    const onHover = vi.fn();
    const chart = render(<AnalyticsHeroChart data={ANALYTICS_HERO_CHART_DATA} hovered={null} onHover={onHover} />);
    fireEvent.mouseMove(chart.container.querySelector('svg') as SVGElement, { clientX: 240 });
    expect(onHover).toHaveBeenCalledWith(3);
  });
});
