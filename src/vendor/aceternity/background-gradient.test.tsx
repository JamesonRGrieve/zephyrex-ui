// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BackgroundGradient } from './background-gradient';

describe('Aceternity UI/BackgroundGradient (vendored, unmodified)', () => {
  it('renders its children above the gradient layers', () => {
    render(<BackgroundGradient>content here</BackgroundGradient>);
    expect(screen.getByText('content here')).toBeInTheDocument();
  });

  it('applies the container and content classNames', () => {
    const { container } = render(
      <BackgroundGradient containerClassName='my-container' className='my-content'>
        x
      </BackgroundGradient>,
    );
    expect(container.querySelector('.my-container')).not.toBeNull();
    expect(container.querySelector('.my-content')).not.toBeNull();
  });

  it('renders two gradient layers', () => {
    const { container } = render(<BackgroundGradient>x</BackgroundGradient>);
    expect(container.querySelectorAll('.blur-xl').length + container.querySelectorAll('[class*="radial-gradient"]').length).toBeGreaterThanOrEqual(2);
  });
});
