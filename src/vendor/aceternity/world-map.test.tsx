// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WorldMap from './world-map';

const route = { start: { lat: 0, lng: 0 }, end: { lat: 45, lng: 90 } };

describe('Aceternity/WorldMap (vendored, unmodified)', () => {
  // Building the dotted map takes longer than the default 5 s on a shared runner lane.
  it('renders the dotted map as an inline SVG image', { timeout: 30_000 }, () => {
    render(<WorldMap />);
    const map = screen.getByAltText('world map');
    expect(map.getAttribute('src')).toMatch(/^data:image\/svg\+xml;utf8,/);
  });

  it('draws one curved arc per route between projected points', () => {
    const { container } = render(<WorldMap dots={[route, route]} lineColor='#f00' />);
    const arcs = container.querySelectorAll('path[stroke="url(#path-gradient)"]');
    expect(arcs).toHaveLength(2);
    // (0, 0) projects to (400, 200); (45, 90) to (600, 100); the control point rises 50 above the higher end.
    expect(arcs[0]).toHaveAttribute('d', 'M 400 200 Q 500 50 600 100');
    expect(container.querySelector('stop[stop-color="#f00"]')).not.toBeNull();
  });
});
