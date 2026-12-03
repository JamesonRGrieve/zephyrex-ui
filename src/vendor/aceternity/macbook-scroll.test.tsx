// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MacbookScroll } from './macbook-scroll';

describe('Aceternity/MacbookScroll (vendored, unmodified)', () => {
  it('shows the default headline, the screen image and a full keyboard', () => {
    const { container } = render(<MacbookScroll src='screen.png' />);
    expect(screen.getByText(/This Macbook is built with Tailwindcss/)).toBeInTheDocument();
    expect(screen.getByAltText('aceternity logo')).toHaveAttribute('src', 'screen.png');
    expect(screen.getByText('esc')).toBeInTheDocument();
    expect(container.querySelector('.bg-gradient-to-t.z-50')).toBeNull();
  });

  it('uses a custom title, the bottom gradient and a badge', () => {
    const { container } = render(<MacbookScroll title='Custom title' showGradient badge={<span>Badge</span>} />);
    expect(screen.getByText('Custom title')).toBeInTheDocument();
    expect(screen.getByText('Badge').parentElement).toHaveClass('absolute', 'bottom-4', 'left-4');
    expect(container.querySelector('.bg-gradient-to-t.z-50')).not.toBeNull();
  });
});
