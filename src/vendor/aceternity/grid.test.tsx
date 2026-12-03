// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GridBackgroundPreview from './grid';

describe('Aceternity/GridBackground (vendored, unmodified)', () => {
  it('renders the grid surface, the radial fade and its heading', () => {
    const { container } = render(<GridBackgroundPreview />);
    expect(container.firstElementChild).toHaveClass('bg-grid-white/[0.1]');
    expect(container.querySelector('.pointer-events-none')).not.toBeNull();
    expect(screen.getByText('Backgrounds')).toHaveClass('bg-clip-text');
  });
});
