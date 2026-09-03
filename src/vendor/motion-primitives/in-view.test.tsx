// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InView } from './in-view';

describe('Motion Primitives/InView (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(
      <InView>
        <p>Reveal me</p>
      </InView>,
    );
    expect(screen.getByText('Reveal me')).toBeInTheDocument();
  });

  it('defaults the wrapper to a div', () => {
    const { container } = render(
      <InView>
        <span>content</span>
      </InView>,
    );
    expect((container.firstChild as HTMLElement).tagName).toBe('DIV');
  });

  it('honors the `as` element type', () => {
    const { container } = render(
      <InView as='section'>
        <span>content</span>
      </InView>,
    );
    expect(container.querySelector('section')).toBeTruthy();
  });
});
