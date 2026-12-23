// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TextAnimation from './staggerText';

// Each part sits in an overflow-hidden mask span that wraps the moving span.
const parts = (container: HTMLElement) =>
  [...container.querySelectorAll('span.overflow-hidden > span')].map((s) => s.textContent);

describe('Vengeance UI/TextAnimation (staggerText, vendored, unmodified)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('splits text into masked words by default, keeping the spaces between them', () => {
    const { container } = render(<TextAnimation>Build calm motion</TextAnimation>);
    expect(parts(container)).toEqual(['Build', 'calm', 'motion']);
    expect(container.textContent).toBe('Build calm motion');
  });

  it('splits into letters, turning spaces into non-breaking spaces', () => {
    const { container } = render(<TextAnimation divideBy='letter'>Hi yo</TextAnimation>);
    expect(parts(container)).toEqual(['H', 'i', '\u00A0', 'y', 'o']);
  });

  it('accepts numbers as text', () => {
    const { container } = render(<TextAnimation divideBy='letter'>{2026}</TextAnimation>);
    expect(parts(container)).toEqual(['2', '0', '2', '6']);
  });

  it('renders other children untouched, with a console warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { container } = render(
      <TextAnimation>
        <em>rich</em>
      </TextAnimation>,
    );
    expect(container.innerHTML).toBe('<em>rich</em>');
    expect(warn).toHaveBeenCalledWith('TextAnimation only supports plain text/string children.');
  });
});
