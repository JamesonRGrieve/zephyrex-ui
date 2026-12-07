// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnalyticsLineChart, AnalyticsTooltip, DEFAULT_DATA, PALETTE, dotColor, fmtDate, fmtNum } from './analytics-chart';

const tooltips = () => [...document.querySelectorAll<HTMLElement>('[data-slot="analytics-tooltip"]')];

describe('Cult UI/AnalyticsChart (vendored, unmodified)', () => {
  it('formats numbers and dates and picks palette colours along the series', () => {
    expect(fmtNum(12891)).toBe('12,891');
    expect(fmtDate('2024-04-10')).toBe('Wed, Apr 10, 2024');
    expect(dotColor(0, 7)).toBe(PALETTE[0]);
    expect(dotColor(6, 7)).toBe(PALETTE[6]);
    expect(dotColor(0, 1)).toBe(PALETTE[6]);
    expect(dotColor(1, 3, ['a', 'b'])).toBe('b');
  });

  it('draws a labelled chart and reveals the pinned tooltips once mounted', async () => {
    render(<AnalyticsLineChart className='chart' gridLines={4} />);
    const svg = screen.getByRole('img', { name: 'Analytics line chart' });
    expect(svg.closest('[data-slot="analytics-line-chart"]')).toHaveClass('chart');
    expect(svg.querySelectorAll('line')).toHaveLength(4);
    expect(svg.querySelectorAll('stop')).toHaveLength(4);
    expect(tooltips()).toHaveLength(DEFAULT_DATA.length);
    await waitFor(() => expect(tooltips()[2]?.style.opacity).toBe('1'));
    expect(tooltips()[6]?.style.opacity).toBe('1');
    expect(tooltips()[0]?.style.opacity).toBe('0');
    expect(tooltips()[6]).toHaveTextContent('40,171 clicks');
  });

  it('shows the nearest point on hover and hides it on leave', async () => {
    render(<AnalyticsLineChart pinnedIndices={[]} valueLabel='views' />);
    await waitFor(() => expect(document.querySelector('line')?.style.opacity).toBe('1'));
    const svg = screen.getByRole('img');
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 600, height: 280 } as DOMRect);
    fireEvent.mouseMove(svg, { clientX: 50 });
    expect(tooltips()[0]?.style.opacity).toBe('1');
    expect(tooltips()[0]?.style.zIndex).toBe('50');
    expect(tooltips()[0]).toHaveTextContent('8,420 views');
    fireEvent.mouseMove(svg, { clientX: 0 });
    expect(tooltips().every((tip) => tip.style.opacity === '0')).toBe(true);
    fireEvent.mouseMove(svg, { clientX: 552 });
    expect(tooltips()[6]?.style.opacity).toBe('1');
    fireEvent.mouseLeave(svg);
    expect(tooltips()[6]?.style.opacity).toBe('0');
  });

  it('pins both points of a two-point series and the only point of one', async () => {
    const two = [
      { date: '2026-01-01', label: 'a', value: 1 },
      { date: '2026-01-02', label: 'a', value: 2 },
    ];
    const { unmount } = render(<AnalyticsLineChart data={two} />);
    await waitFor(() => expect(tooltips().map((tip) => tip.style.opacity)).toEqual(['1', '1']));
    unmount();
    render(<AnalyticsLineChart data={[two[0] as (typeof two)[number]]} />);
    await waitFor(() => expect(tooltips()[0]?.style.opacity).toBe('1'));
  });

  it('renders a standalone tooltip below its point', () => {
    render(
      <AnalyticsTooltip
        point={{ date: '2026-01-01', label: 'x', value: 5, x: 0, y: 0, formattedDate: 'Thu', color: 'red' }}
        color='red'
        px={10}
        py={20}
        side='bottom'
        valueLabel='hits'
        show={false}
      />,
    );
    const [tip] = tooltips();
    expect(tip?.style.left).toBe('10px');
    expect(tip?.style.opacity).toBe('0');
    expect(tip?.style.zIndex).toBe('10');
    expect(tip).toHaveTextContent('5 hits');
  });
});
