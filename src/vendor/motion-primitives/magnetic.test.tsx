// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Magnetic } from './magnetic';

describe('Motion Primitives/Magnetic (vendored, unmodified)', () => {
  it('renders its child', () => {
    render(
      <Magnetic>
        <button type='button'>Pull me</button>
      </Magnetic>,
    );
    expect(screen.getByRole('button', { name: 'Pull me' })).toBeInTheDocument();
  });

  it('wraps the child in a single motion div', () => {
    const { container } = render(
      <Magnetic>
        <span>child</span>
      </Magnetic>,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.tagName).toBe('DIV');
    expect(root).toContainElement(screen.getByText('child'));
  });

  it('accepts alternate action areas without breaking rendering', () => {
    render(
      <div>
        <Magnetic actionArea='parent'>
          <span>parent-mode</span>
        </Magnetic>
      </div>,
    );
    expect(screen.getByText('parent-mode')).toBeInTheDocument();
  });
});
