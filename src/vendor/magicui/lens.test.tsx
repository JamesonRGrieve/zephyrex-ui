// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Lens } from './lens';

describe('Magic UI/Lens (vendored, unmodified)', () => {
  it('renders its children inside a labelled region', () => {
    render(
      <Lens>
        <span>zoom target</span>
      </Lens>,
    );
    const region = screen.getByRole('region', { name: 'Zoom Area' });
    expect(region).toBeInTheDocument();
    expect(screen.getByText('zoom target')).toBeInTheDocument();
  });

  it('honors a custom aria-label', () => {
    render(
      <Lens ariaLabel='Magnifier'>
        <span>x</span>
      </Lens>,
    );
    expect(screen.getByRole('region', { name: 'Magnifier' })).toBeInTheDocument();
  });

  it('renders a duplicated zoomed layer when static', () => {
    render(
      <Lens isStatic>
        <span>lens content</span>
      </Lens>,
    );
    // once in the base layer, once in the always-on zoomed overlay
    expect(screen.getAllByText('lens content')).toHaveLength(2);
  });

  it('throws when zoomFactor is less than 1', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <Lens zoomFactor={0.5}>
          <span>x</span>
        </Lens>,
      ),
    ).toThrow(/zoomFactor/);
    spy.mockRestore();
  });

  it('throws when lensSize is negative', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <Lens lensSize={-10}>
          <span>x</span>
        </Lens>,
      ),
    ).toThrow(/lensSize/);
    spy.mockRestore();
  });
});
