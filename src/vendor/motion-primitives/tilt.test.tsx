// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tilt } from './tilt';

describe('Motion Primitives/Tilt (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(
      <Tilt>
        <div>Card content</div>
      </Tilt>,
    );
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies the className to the tilt root', () => {
    const { container } = render(
      <Tilt className='rounded-xl'>
        <div>content</div>
      </Tilt>,
    );
    expect(container.firstChild).toHaveClass('rounded-xl');
  });

  it('establishes a 3D transform context on the root', () => {
    const { container } = render(
      <Tilt>
        <div>content</div>
      </Tilt>,
    );
    const root = container.firstChild as HTMLElement;
    expect(root.getAttribute('style') ?? '').toContain('preserve-3d');
  });
});
