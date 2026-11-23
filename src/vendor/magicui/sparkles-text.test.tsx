// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SparklesText } from './sparkles-text';

describe('Magic UI/SparklesText (vendored, unmodified)', () => {
  it('renders its text in a strong element', () => {
    render(<SparklesText>Shine</SparklesText>);
    expect(screen.getByText('Shine').tagName).toBe('STRONG');
  });

  it('renders sparklesCount sparkles', () => {
    const { container } = render(<SparklesText sparklesCount={6}>Shine</SparklesText>);
    expect(container.querySelectorAll('svg')).toHaveLength(6);
  });

  it('paints each sparkle in one of the two colours', () => {
    const { container } = render(
      <SparklesText sparklesCount={8} colors={{ first: '#111111', second: '#222222' }}>
        Shine
      </SparklesText>,
    );
    for (const path of container.querySelectorAll('path')) {
      expect(['#111111', '#222222']).toContain(path.getAttribute('fill'));
    }
  });

  it('publishes the colours as CSS custom properties', () => {
    const { container } = render(<SparklesText colors={{ first: '#111111', second: '#222222' }}>Shine</SparklesText>);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--sparkles-first-color')).toBe('#111111');
    expect(root.style.getPropertyValue('--sparkles-second-color')).toBe('#222222');
  });

  it('clears its refresh interval on unmount', () => {
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<SparklesText>Shine</SparklesText>);
    unmount();
    expect(clear).toHaveBeenCalled();
    clear.mockRestore();
  });
});
