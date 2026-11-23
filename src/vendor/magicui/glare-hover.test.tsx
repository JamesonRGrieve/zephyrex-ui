// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlareHover } from './glare-hover';

describe('Magic UI/GlareHover (vendored, unmodified)', () => {
  it('renders its children', () => {
    render(
      <GlareHover>
        <span>glare content</span>
      </GlareHover>,
    );
    expect(screen.getByText('glare content')).toBeInTheDocument();
  });

  it('publishes the angle, duration and size as CSS custom properties', () => {
    const { container } = render(<GlareHover angle={-30} duration={500} size={280} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--gh-angle')).toBe('-30deg');
    expect(root.style.getPropertyValue('--gh-duration')).toBe('500ms');
    expect(root.style.getPropertyValue('--gh-size')).toBe('280%');
  });

  it('converts the hex glare color to rgba using the opacity prop', () => {
    const { container } = render(<GlareHover color='#ffffff' opacity={0.5} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue('--gh-rgba')).toBe('rgba(255,255,255,0.5)');
  });

  it('applies explicit width/height when provided', () => {
    const { container } = render(<GlareHover width='320px' height='200px' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.width).toBe('320px');
    expect(root.style.height).toBe('200px');
  });

  it('merges a custom className onto the root', () => {
    const { container } = render(<GlareHover className='glare-x' />);
    expect(container.firstElementChild).toHaveClass('glare-x');
    expect(container.firstElementChild).toHaveClass('overflow-hidden');
  });
});
