// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DottedMap } from './dotted-map';

describe('Magic UI/DottedMap (vendored, unmodified)', () => {
  it('renders an svg whose viewBox is derived from width/height', () => {
    const { container } = render(<DottedMap width={120} height={60} mapSamples={400} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('viewBox', '0 0 120 60');
  });

  it('renders dot circles sampled across the map', () => {
    const { container } = render(<DottedMap mapSamples={400} />);
    expect(container.querySelectorAll('circle').length).toBeGreaterThan(0);
  });

  it('renders a marker circle using the marker color', () => {
    const { container } = render(
      <DottedMap mapSamples={400} markerColor='#123456' markers={[{ lat: 0, lng: 0, size: 1 }]} />,
    );
    expect(container.querySelector('circle[fill="#123456"]')).not.toBeNull();
  });

  it('emits SMIL <animate> tags when a marker pulses', () => {
    const { container } = render(
      <DottedMap mapSamples={400} pulse markers={[{ lat: 0, lng: 0, size: 1 }]} />,
    );
    expect(container.querySelectorAll('animate').length).toBeGreaterThan(0);
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<DottedMap mapSamples={400} className='map-x' />);
    expect(container.querySelector('svg')).toHaveClass('map-x');
  });
});
