// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconCloud } from './icon-cloud';

// happy-dom has no 2D canvas context, so the sphere never draws; we assert the
// canvas element, accessibility, and the play/pause control wiring.
describe('Magic UI/IconCloud (vendored, unmodified)', () => {
  it('renders an accessible canvas', () => {
    const { container } = render(<IconCloud showControl={false} />);
    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();
    expect(canvas).toHaveAttribute('role', 'img');
    expect(canvas).toHaveAttribute('aria-label', 'Interactive 3D Icon Cloud');
  });

  it('renders the pause/play control by default', () => {
    render(<IconCloud />);
    expect(screen.getByRole('button', { name: 'Pause Animation' })).toBeInTheDocument();
  });

  it('omits the control when showControl is false', () => {
    render(<IconCloud showControl={false} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('toggles the control label between pause and play', () => {
    render(<IconCloud />);
    const control = screen.getByRole('button', { name: 'Pause Animation' });
    fireEvent.click(control);
    expect(screen.getByRole('button', { name: 'Play Animation' })).toBeInTheDocument();
  });
});
