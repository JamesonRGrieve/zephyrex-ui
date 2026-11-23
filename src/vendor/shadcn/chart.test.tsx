// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChartContainer, ChartStyle } from './chart';

const CONFIG = {
  desktop: { label: 'Desktop', color: '#111111' },
  mobile: { label: 'Mobile', theme: { light: '#222222', dark: '#333333' } },
};

describe('shadcn/Chart (vendored, unmodified)', () => {
  it('scopes the chart in a data-chart container', () => {
    const { container } = render(
      <ChartContainer config={CONFIG} id='sales'>
        <svg />
      </ChartContainer>,
    );
    expect(container.querySelector('[data-chart="chart-sales"]')).not.toBeNull();
  });

  it('writes a colour variable per series, per theme', () => {
    const { container } = render(<ChartStyle id='chart-x' config={CONFIG} />);
    const css = container.querySelector('style')?.innerHTML ?? '';
    expect(css).toContain('--color-desktop: #111111');
    expect(css).toContain('--color-mobile: #222222');
    expect(css).toContain('--color-mobile: #333333');
  });

  it('writes nothing for a config without colours', () => {
    const { container } = render(<ChartStyle id='chart-y' config={{ a: { label: 'A' } }} />);
    expect(container.querySelector('style')).toBeNull();
  });
});
