// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MovingLine, { Content } from './moving-line';

describe('Aceternity/MovingLine (vendored, unmodified)', () => {
  it('draws a static track and a scroll-driven path beside three content blocks', () => {
    const { container } = render(<MovingLine />);
    const paths = container.querySelectorAll('svg path');
    expect(paths).toHaveLength(2);
    expect(paths[0]).toHaveAttribute('stroke', 'url(#paint0_linear_207_38)');
    expect(paths[1]).toHaveAttribute('stroke', 'var(--blue-500)');
    expect(screen.getAllByText('The path follows the scroll')).toHaveLength(3);
  });

  it('exports the filler content block on its own', () => {
    const { container } = render(<Content />);
    expect(container.querySelector('.content')).not.toBeNull();
    expect(screen.getByText(/the path is being animated/)).toBeInTheDocument();
  });
});
