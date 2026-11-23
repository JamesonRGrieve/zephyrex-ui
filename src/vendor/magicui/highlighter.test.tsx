// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { annotate } from 'rough-notation';
import { Highlighter } from './highlighter';

// rough-notation draws onto measured SVG geometry that happy-dom cannot provide,
// so we mock the annotator and assert the wiring instead of the drawn stroke.
vi.mock('rough-notation', () => ({
  annotate: vi.fn(() => ({ show: vi.fn(), hide: vi.fn(), remove: vi.fn() })),
}));

describe('Magic UI/Highlighter (vendored, unmodified)', () => {
  it('renders its children inside an inline span', () => {
    render(<Highlighter>marked</Highlighter>);
    const span = screen.getByText('marked');
    expect(span.tagName).toBe('SPAN');
    expect(span).toHaveClass('inline-block');
  });

  it('annotates the element with the default highlight action', () => {
    render(<Highlighter>x</Highlighter>);
    expect(annotate).toHaveBeenCalled();
    const config = vi.mocked(annotate).mock.calls[0][1];
    expect(config).toMatchObject({ type: 'highlight', color: '#ffd1dc' });
  });

  it('passes the chosen action and color through to the annotator', () => {
    vi.mocked(annotate).mockClear();
    render(
      <Highlighter action='underline' color='#6d28d9'>
        x
      </Highlighter>,
    );
    const config = vi.mocked(annotate).mock.calls[0][1];
    expect(config).toMatchObject({ type: 'underline', color: '#6d28d9' });
  });

  it('shows the annotation immediately when isView is false', () => {
    vi.mocked(annotate).mockClear();
    render(<Highlighter>x</Highlighter>);
    const instance = vi.mocked(annotate).mock.results[0].value as { show: () => void };
    expect(instance.show).toHaveBeenCalled();
  });
});
